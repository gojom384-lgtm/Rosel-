/*
# Create profiles table for ROSEL

1. New Tables
- `profiles`: public profile data for each ROSEL member.
  - `id` (uuid, primary key, references auth.users, cascades on delete)
  - `username` (text, unique, not null) — display name chosen at sign-up
  - `avatar_url` (text, nullable) — reserved for future use
  - `created_at` (timestamptz, default now())

2. Triggers
- `handle_new_user`: a SECURITY DEFINER trigger function on `auth.users`
  that automatically creates a matching `profiles` row whenever a new
  user signs up, deriving the username from metadata or the email prefix.

3. Security
- Enable RLS on `profiles`.
- Grant SELECT, UPDATE to `authenticated` (the app requires sign-in).
- Policies: users may read any profile (needed for welcome greetings) but
  may only update their own profile row.
- The trigger function is locked down: revoke execute from public/anon.
*/

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  avatar_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT, UPDATE ON public.profiles TO authenticated;

DROP POLICY IF EXISTS "Users can view profiles" ON public.profiles;
CREATE POLICY "Users can view profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  base_username text;
  final_username text;
  suffix int := 0;
BEGIN
  base_username := COALESCE(
    NULLIF(new.raw_user_meta_data->>'username', ''),
    split_part(new.email, '@', 1)
  );
  final_username := base_username;
  WHILE EXISTS (SELECT 1 FROM public.profiles WHERE username = final_username) LOOP
    suffix := suffix + 1;
    final_username := base_username || suffix::text;
  END LOOP;

  INSERT INTO public.profiles (id, username)
  VALUES (new.id, final_username);

  RETURN new;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon;
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
