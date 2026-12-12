export interface Perfume {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  price: number;
  image: string;
  notes: { top: string[]; heart: string[]; base: string[] };
  concentration: string;
}

const img = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=940`;

interface DetailedSeed {
  name: string;
  tagline: string;
  description: string;
  category: string;
  price: number;
  imageId: number;
  notes: { top: string[]; heart: string[]; base: string[] };
  concentration: string;
}

const DETAILED: DetailedSeed[] = [
  {
    name: 'Noir Élixir',
    tagline: 'Darkness, distilled into desire',
    description:
      'A nocturnal masterpiece. Noir Élixir opens with a whisper of black pepper before unfurling into a velvet heart of Damask rose and smoky oud. It lingers like a secret told at midnight.',
    category: 'Woody Oriental',
    price: 320,
    imageId: 11216321,
    notes: {
      top: ['Black Pepper', 'Bergamot', 'Cardamom'],
      heart: ['Damask Rose', 'Smoked Oud', 'Violet Leaf'],
      base: ['Amber', 'Vanilla Absolute', 'Patchouli'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Rose Impériale',
    tagline: 'A thousand petals, one signature',
    description:
      'The crown jewel of the house. Centifolia rose from Grasse is elevated by lychee nectar and wrapped in a golden accord of sandalwood. Regal, radiant, unforgettable.',
    category: 'Floral',
    price: 285,
    imageId: 26600130,
    notes: {
      top: ['Lychee Nectar', 'Pink Pepper', 'Mandarin'],
      heart: ['Centifolia Rose', 'Peony', 'Magnolia'],
      base: ['Sandalwood', 'White Musk', 'Cedarwood'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Or Solaire',
    tagline: 'Golden hour, captured in glass',
    description:
      'Sun-warmed amber meets luminous neroli in this radiant composition. A fragrance of late afternoons on the Côte d’Azur — honeyed light, salt air, and bare skin.',
    category: 'Amber',
    price: 265,
    imageId: 7702669,
    notes: {
      top: ['Neroli', 'Bergamot', 'Sea Salt'],
      heart: ['Orange Blossom', 'Jasmine Sambac', 'Ylang-Ylang'],
      base: ['Golden Amber', 'Tonka Bean', 'Benzoin'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Velvet Oud',
    tagline: 'The rarest wood, worn like silk',
    description:
      'Cambodian oud is softened with crushed velvet accords and a trace of Bulgarian lavender. Intimate yet commanding — a private library lined with leather and time.',
    category: 'Woody',
    price: 340,
    imageId: 21008941,
    notes: {
      top: ['Bulgarian Lavender', 'Saffron', 'Aldehydes'],
      heart: ['Cambodian Oud', 'Turkish Rose', 'Leather'],
      base: ['Vetiver', 'Oakmoss', 'Muscone'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Fleur de Lune',
    tagline: 'Moonlight on white petals',
    description:
      'A luminous white floral for the quiet hours. Night-blooming jasmine and tuberose float over cool iris and a bed of cashmere musk. Ethereal, weightless, pure.',
    category: 'Floral',
    price: 245,
    imageId: 12402366,
    notes: {
      top: ['Cool Iris', 'Green Leaves', 'Dew Accord'],
      heart: ['Night Jasmine', 'Tuberose', 'Lily of the Valley'],
      base: ['Cashmere Musk', 'Blond Woods', 'Orcanox'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Cuir Noir',
    tagline: 'Leather, rewritten in ink and smoke',
    description:
      'An ode to the blackest leather. Birch tar and incense are tamed by ripe plum and a trace of tobacco flower. Bold, magnetic, unapologetically intense.',
    category: 'Leather',
    price: 310,
    imageId: 15096784,
    notes: {
      top: ['Ripe Plum', 'Pink Pepper', 'Rum Accord'],
      heart: ['Birch Tar', 'Tobacco Flower', 'Incense'],
      base: ['Black Leather', 'Styrax', 'Vanilla Bourbon'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Aube Dorée',
    tagline: 'The first light of a golden dawn',
    description:
      'Morning light in a bottle. Sparkling bergamot and honeyed chamomile melt into warm orris and soft amber — the tender promise of a new beginning.',
    category: 'Amber',
    price: 230,
    imageId: 37468240,
    notes: {
      top: ['Sparkling Bergamot', 'Chamomile', 'Pear Sorbet'],
      heart: ['Warm Orris', 'Honey', 'Mimosa'],
      base: ['Soft Amber', 'White Cedar', 'Musk'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Jardin Secret',
    tagline: 'A hidden garden after the rain',
    description:
      'Green galbanum and crushed fig leaf open onto a heart of wild fig and rain-soaked florals. Fresh yet deeply sensual — a garden no one else may enter.',
    category: 'Green Floral',
    price: 255,
    imageId: 8747310,
    notes: {
      top: ['Galbanum', 'Fig Leaf', 'Bitter Orange'],
      heart: ['Wild Fig', 'Rain Accord', 'Hedione'],
      base: ['Grisewood', 'Moss', 'Skin Musk'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Nuit d’Or',
    tagline: 'An evening that never ends',
    description:
      'Candied orange and dark chocolate melt into a dusk of myrrh and vanilla. Nuit d’Or is the last glass of champagne, the last dance, the slow drive home.',
    category: 'Gourmand Oriental',
    price: 295,
    imageId: 8625543,
    notes: {
      top: ['Candied Orange', 'Cacao', 'Star Anise'],
      heart: ['Myrrh', 'Davana', 'Dried Fruits'],
      base: ['Bourbon Vanilla', 'Tonka', 'Suede'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Blanc Éternel',
    tagline: 'Purity, elevated to an art',
    description:
      'A minimalist monument. Iris butter and white amber are suspended in cold air and aldehydes — stark, serene, and quietly unforgettable.',
    category: 'Musky Floral',
    price: 275,
    imageId: 15926320,
    notes: {
      top: ['Aldehydes', 'Cold Air Accord', 'White Pepper'],
      heart: ['Iris Butter', 'White Lily', 'Ambrette'],
      base: ['White Amber', 'Cashmeran', 'Musk Blanc'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Santal Royal',
    tagline: 'Creamy wood, crowned in gold',
    description:
      'Mysore sandalwood at its most opulent, folded into coconut milk and a whisper of cardamom. A meditative warmth that stays close to the skin all day.',
    category: 'Woody',
    price: 305,
    imageId: 11711808,
    notes: {
      top: ['Cardamom', 'Coconut Milk', 'Bergamot'],
      heart: ['Mysore Sandalwood', 'Papyrus', 'Iris'],
      base: ['Tonka', 'Ambroxan', 'Vanilla'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Épice Noire',
    tagline: 'Spice, smoke and scarlet silk',
    description:
      'A spice route in a flacon. Saffron and cinnamon leaf blaze over black rose and smoked papyrus. Made for entrances — and for exits no one forgets.',
    category: 'Spicy Oriental',
    price: 290,
    imageId: 13767420,
    notes: {
      top: ['Saffron', 'Cinnamon Leaf', 'Nutmeg'],
      heart: ['Black Rose', 'Smoked Papyrus', 'Clove'],
      base: ['Labdanum', 'Guaiac Wood', 'Vanilla Smoke'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Cristal de Rose',
    tagline: 'Rose held in crystal light',
    description:
      'Lychee and morning dew sparkle over a heart of crystal rose and peony. A fragrance like light passing through cut glass — delicate, luminous, precious.',
    category: 'Floral',
    price: 275,
    imageId: 30405427,
    notes: {
      top: ['Lychee', 'Dew Accord', 'Bergamot'],
      heart: ['Crystal Rose Accord', 'Peony', 'Magnolia'],
      base: ['White Musk', 'Blonde Woods', 'Amber'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Ambre Tactile',
    tagline: 'Amber you can almost touch',
    description:
      'A dense, radiant amber wrapped in cinnamon and sea-kissed labdanum. Ambre Tactile has presence — the warmth of skin, the weight of gold.',
    category: 'Amber',
    price: 295,
    imageId: 8624586,
    notes: {
      top: ['Bergamot', 'Cinnamon', 'Sea Salt'],
      heart: ['Amber', 'Labdanum', 'Jasmine'],
      base: ['Vanilla', 'Benzoin', 'Sandalwood'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Vétiver de Nuit',
    tagline: 'Vetiver beneath a silver moon',
    description:
      'Haitian vetiver cooled to midnight. Grapefruit and pink pepper sharpen the opening before moonlit roots, iris, and dark woods take over the evening.',
    category: 'Woody',
    price: 280,
    imageId: 35658148,
    notes: {
      top: ['Grapefruit', 'Pink Pepper', 'Nutmeg'],
      heart: ['Night Vetiver', 'Iris', 'Cedarwood'],
      base: ['Musk', 'Dark Woods', 'Amber'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Jardin de Verre',
    tagline: 'A garden grown inside glass',
    description:
      'A greenhouse of light. Galbanum and fig leaf breathe under glass before wild fig and jasmine bloom in the humidity. Green, transparent, alive.',
    category: 'Green Floral',
    price: 265,
    imageId: 8166566,
    notes: {
      top: ['Galbanum', 'Fig Leaf', 'Citrus'],
      heart: ['Glasshouse Accord', 'Wild Fig', 'Jasmine'],
      base: ['Moss', 'Cedarwood', 'Skin Musk'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Miel de Minuit',
    tagline: 'Honey gathered at midnight',
    description:
      'Dark honey drawn from night-flowering fields, warmed with orange and star anise, settling into tonka and gently smoked woods. Sweetness with a shadow.',
    category: 'Gourmand',
    price: 290,
    imageId: 7814535,
    notes: {
      top: ['Dark Honey', 'Orange', 'Star Anise'],
      heart: ['Midnight Honey Accord', 'Davana', 'Rose'],
      base: ['Tonka', 'Benzoin', 'Smoked Woods'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Oud Impérial',
    tagline: 'Imperial oud beneath a gold crown',
    description:
      'The house at its most majestic. Saffron-lit oud meets Grasse rose and papyrus, resting on a throne of amber and leather. Reserved for the bold.',
    category: 'Oriental',
    price: 355,
    imageId: 21926651,
    notes: {
      top: ['Saffron', 'Bergamot', 'Nutmeg'],
      heart: ['Imperial Oud', 'Rose', 'Papyrus'],
      base: ['Amber', 'Leather', 'Sandalwood'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Lumière Blanche',
    tagline: 'White light through sheer curtains',
    description:
      'A study in softness. Aldehydes and pear dissolve into white rose and orris, diffusing like morning sun through linen. Clean, radiant, serene.',
    category: 'Musky Floral',
    price: 245,
    imageId: 1190829,
    notes: {
      top: ['Aldehydes', 'Pear', 'Cold Air Accord'],
      heart: ['White Rose', 'Orris', 'Cotton Accord'],
      base: ['Musk Blanc', 'Cashmeran', 'Vanilla'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Épice Voyageuse',
    tagline: 'Spices carried across the sea',
    description:
      'A navigator’s fragrance. Cardamom, cinnamon, and clove — cargo from distant ports — folded into black rose and vanilla-tinged labdanum.',
    category: 'Spicy Oriental',
    price: 300,
    imageId: 19954486,
    notes: {
      top: ['Cardamom', 'Cinnamon', 'Bergamot'],
      heart: ['Voyager Spice Accord', 'Black Rose', 'Clove'],
      base: ['Labdanum', 'Guaiac Wood', 'Vanilla'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Santal de Soie',
    tagline: 'Sandalwood spun into silk',
    description:
      'Mysore sandalwood drawn into threads of silk, softened with coconut milk and iris. A scent like fine fabric against the skin — smooth, warm, weightless.',
    category: 'Woody',
    price: 310,
    imageId: 12402364,
    notes: {
      top: ['Coconut Milk', 'Cardamom', 'Bergamot'],
      heart: ['Silk Sandalwood Accord', 'Iris', 'Papyrus'],
      base: ['Tonka', 'Musk', 'Ambroxan'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Rose Éternelle',
    tagline: 'A rose that never fades',
    description:
      'Rose, captured at its perfect hour and held there forever. Raspberry-bright petals over peony and geranium, anchored in patchouli and white musk.',
    category: 'Floral',
    price: 320,
    imageId: 21308575,
    notes: {
      top: ['Dew Accord', 'Raspberry', 'Pink Pepper'],
      heart: ['Eternal Rose Accord', 'Peony', 'Geranium'],
      base: ['Patchouli', 'White Musk', 'Cedarwood'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Nuit Blanche',
    tagline: 'A sleepless night in Paris',
    description:
      'The city at 3 a.m. Bergamot and sea salt spark like streetlights before amber, orange blossom, and tonka carry the night until sunrise.',
    category: 'Amber',
    price: 295,
    imageId: 13875783,
    notes: {
      top: ['Bergamot', 'Pink Pepper', 'Sea Salt'],
      heart: ['Night Amber Accord', 'Orange Blossom', 'Rose'],
      base: ['Vanilla', 'Tonka', 'Musk'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Fleur de Velours',
    tagline: 'Petals pressed into velvet',
    description:
      'Tuberose and jasmine pressed deep into plush velvet accord, dusted with violet leaf and peach. Opulent, tactile, extravagantly soft.',
    category: 'Floral',
    price: 285,
    imageId: 10924520,
    notes: {
      top: ['Violet Leaf', 'Peach', 'Dew Accord'],
      heart: ['Velvet Petals Accord', 'Tuberose', 'Jasmine'],
      base: ['Cashmere Musk', 'Sandalwood', 'Vanilla'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Cuir de Chine',
    tagline: 'Ink-black leather, lacquered',
    description:
      'Leather finished like lacquer. Plum and saffron gleam over a polished black leather accord, violet and incense cool beneath. Sleek as a mallet handle.',
    category: 'Leather',
    price: 335,
    imageId: 32645070,
    notes: {
      top: ['Plum', 'Saffron', 'Pink Pepper'],
      heart: ['Lacquered Leather Accord', 'Violet', 'Incense'],
      base: ['Styrax', 'Vanilla', 'Oud'],
    },
    concentration: 'Extrait de Parfum',
  },
  {
    name: 'Cèdre Sauvage',
    tagline: 'Wild cedar under open sky',
    description:
      'Cedar grown without walls. Pine needles and grapefruit open the canopy before wild cedarwood, lavender, and moss breathe the mountain in.',
    category: 'Woody',
    price: 235,
    imageId: 7270670,
    notes: {
      top: ['Pine Needles', 'Grapefruit', 'Cardamom'],
      heart: ['Wild Cedarwood', 'Lavender', 'Sage'],
      base: ['Vetiver', 'Moss', 'Amber'],
    },
    concentration: 'Eau de Parfum',
  },
  {
    name: 'Vanille Noire',
    tagline: 'Black vanilla, velvet deep',
    description:
      'Bourbon vanilla taken to its darkest expression — orchid and davana folded into smoke, tonka, and benzoin. Dessert, served after midnight.',
    category: 'Gourmand',
    price: 295,
    imageId: 21067590,
    notes: {
      top: ['Bourbon Vanilla', 'Rum', 'Clove'],
      heart: ['Vanilla Absolute', 'Orchid', 'Davana'],
      base: ['Tonka', 'Benzoin', 'Smoked Woods'],
    },
    concentration: 'Extrait de Parfum',
  },
];

// [name, tagline, category, concentration, price, imageId, top notes, heart notes, base notes]
type Seed = [string, string, string, string, number, number, string, string, string];

const SEEDS: Seed[] = [
  ['Ambre d’Or', 'Golden warmth at dusk', 'Amber', 'Eau de Parfum', 255, 21008941, 'Bergamot, Honey, Pink Pepper', 'Amber, Rose, Jasmine', 'Vanilla, Sandalwood, Musk'],
  ['Jasmin de Nuit', 'Jasmine that blooms after dark', 'Floral', 'Extrait de Parfum', 275, 7850600, 'Green Leaves, Bergamot, Pear', 'Night Jasmine, Tuberose, Ylang-Ylang', 'Musk, Benzoin, Cedarwood'],
  ['Bois de Minuit', 'Midnight in a cedar forest', 'Woody', 'Eau de Parfum', 265, 15096784, 'Cypress, Cardamom, Grapefruit', 'Cedarwood, Vetiver, Violet', 'Oakmoss, Amber, Leather'],
  ['Vanille Sombre', 'Dark vanilla, softly smoldering', 'Gourmand', 'Extrait de Parfum', 285, 12402366, 'Rum, Bitter Orange, Star Anise', 'Vanilla Orchid, Davana, Cacao', 'Tonka Bean, Benzoin, Woods'],
  ['Musc Éternel', 'A whisper of skin, perfected', 'Floral', 'Eau de Parfum', 235, 15926320, 'Aldehydes, Bergamot, White Pepper', 'Ambrette, Iris, White Lily', 'Musk, Cashmeran, Sandalwood'],
  ['Tabac Royale', 'Honeyed tobacco in a mahogany lounge', 'Leather', 'Extrait de Parfum', 310, 15096784, 'Cognac, Cinnamon, Bergamot', 'Tobacco Leaf, Rose, Clove', 'Leather, Vanilla, Labdanum'],
  ['Fleur de Sel', 'The sea, remembered as a perfume', 'Amber', 'Eau de Parfum', 225, 1190829, 'Sea Salt, Mandarin, Driftwood', 'Ambergris Accord, Sage, Jasmine', 'Sun-dried Amber, Musk, Cedar'],
  ['Iris Argenté', 'Silver iris on cool stone', 'Floral', 'Extrait de Parfum', 290, 12402366, 'Violet Leaf, Bergamot, Carrot Seed', 'Iris Butter, Violet, Mimosa', 'Suede, Vetiver, White Musk'],
  ['Néroli Lumière', 'Orange blossom in full sunlight', 'Floral', 'Eau de Parfum', 230, 8624586, 'Neroli, Lemon, Petitgrain', 'Orange Blossom, Jasmine, Freesia', 'White Musk, Amber, Cedar'],
  ['Encens Sacré', 'Sacred incense at dawn', 'Oriental', 'Extrait de Parfum', 295, 11216321, 'Frankincense, Cypress, Pink Pepper', 'Myrrh, Rose, Jasmine', 'Amber, Oud, Cedarwood'],
  ['Pivoine Soie', 'Peony petals on washed silk', 'Floral', 'Eau de Parfum', 240, 30405427, 'Dew Accord, Bergamot, Green Leaves', 'Peony, Rose, Magnolia', 'Musk, White Woods, Vanilla'],
  ['Miel Doré', 'Liquid honey warmed by the sun', 'Gourmand', 'Eau de Parfum', 250, 7814535, 'Mandarin, Chamomile, Beeswax Accord', 'Honey, Mimosa, Orange Blossom', 'Vanilla, Benzoin, Sandalwood'],
  ['Tubéreuse Ardente', 'Tuberose, burning bright', 'Floral', 'Extrait de Parfum', 290, 10924520, 'Green Leaves, Melon, Pepper', 'Tuberose, Jasmine, Ylang-Ylang', 'Coconut, Sandalwood, Musk'],
  ['Ambre Gris', 'The rarest amber from the deep', 'Amber', 'Extrait de Parfum', 325, 8625543, 'Sea Salt, Bergamot, Pepper', 'Ambergris, Sage, Rose', 'Grey Amber, Musk, Driftwood'],
  ['Encre de Nuit', 'Ink-black woods and violet night', 'Woody', 'Extrait de Parfum', 270, 35658148, 'Violet Leaf, Aldehydes, Pepper', 'Ink Accord, Iris, Cypress', 'Vetiver, Musk, Dark Woods'],
  ['Cuir Doré', 'Golden leather, buttery soft', 'Leather', 'Extrait de Parfum', 315, 21008941, 'Plum, Saffron, Bergamot', 'Suede, Iris, Jasmine', 'Leather, Vanilla, Styrax'],
  ['Figue Dorée', 'A fig tree in golden afternoon', 'Floral', 'Eau de Parfum', 240, 8747310, 'Fig Leaf, Green Notes, Citrus', 'Wild Fig, Coconut, Iris', 'Cedarwood, Moss, Musk'],
  ['Myrrhe Obscure', 'Myrrh from a hidden vault', 'Oriental', 'Extrait de Parfum', 285, 13767420, 'Bergamot, Pink Pepper, Elemi', 'Myrrh, Frankincense, Rose', 'Labdanum, Vanilla, Oud'],
  ['Violette Noire', 'Violets after the rain', 'Floral', 'Eau de Parfum', 245, 15926320, 'Violet Leaf, Dew Accord, Pepper', 'Violet, Iris, Raspberry', 'Musk, Cedarwood, Amber'],
  ['Pin Sauvage', 'Wild pine and cold air', 'Woody', 'Eau de Parfum', 220, 7270670, 'Pine, Eucalyptus, Lemon', 'Pine Needle, Cedarwood, Rosemary', 'Moss, Vetiver, Amber'],
  ['Camélia Blanc', 'White camellia, pure poise', 'Floral', 'Eau de Parfum', 250, 1190829, 'Aldehydes, Bergamot, Green Tea', 'Camellia, White Rose, Peony', 'Musk, Cedar, Amber'],
  ['Nuit Blanche d’Été', 'A summer night that never sleeps', 'Amber', 'Extrait de Parfum', 305, 37468240, 'Mandarin, Saffron, Sea Salt', 'Summer Amber Accord, Orange Blossom, Rose', 'Vanilla, Tonka, Musk'],
];

const DESC_TEMPLATES = [
  (name: string, top: string, heart: string, base: string, tagline: string) =>
    `${name} opens with a sparkle of ${top.toLowerCase()}, then blossoms into ${heart.toLowerCase()} before settling on ${base.toLowerCase()}. ${tagline}.`,
  (name: string, _top: string, heart: string, base: string, tagline: string) =>
    `A composition from the ROSEL atelier. ${heart} form the soul of the scent, and ${base.toLowerCase()} give it an enduring trail. ${tagline}.`,
  (name: string, top: string, _heart: string, base: string, tagline: string) =>
    `Composed for those who prefer to be remembered, ${name} weaves ${top.toLowerCase()} into a trail of ${base.toLowerCase()}. ${tagline}.`,
];

function slug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const SEED_PERFUMES: Perfume[] = SEEDS.map((s, i) => {
  const [name, tagline, category, concentration, price, imageId, top, heart, base] = s;
  const template = DESC_TEMPLATES[i % DESC_TEMPLATES.length];
  return {
    id: slug(name),
    name,
    tagline,
    description: template(name, top, heart, base, tagline),
    category,
    price,
    image: img(imageId),
    notes: {
      top: top.split(', '),
      heart: heart.split(', '),
      base: base.split(', '),
    },
    concentration,
  };
});

const DETAILED_PERFUMES: Perfume[] = DETAILED.map((d) => ({
  ...d,
  id: slug(d.name),
  image: img(d.imageId),
}));

export const PERFUMES: Perfume[] = [...DETAILED_PERFUMES, ...SEED_PERFUMES];

export const CATEGORIES = [
  {
    id: 'floral',
    name: 'The Floral Collection',
    description: 'Rare blossoms, picked at first light.',
    image: img(21773694),
  },
  {
    id: 'amber',
    name: 'The Amber Collection',
    description: 'Golden resins warmed by the sun.',
    image: img(8624586),
  },
  {
    id: 'woody',
    name: 'The Woody Collection',
    description: 'Rare woods, aged like fine wine.',
    image: img(7270670),
  },
  {
    id: 'oriental',
    name: 'The Oriental Collection',
    description: 'Spice routes and midnight silk.',
    image: img(21926651),
  },
];

export function matchesCategory(perfume: Perfume, categoryId: string): boolean {
  const cat = perfume.category.toLowerCase();
  switch (categoryId) {
    case 'floral':
      return cat.includes('floral');
    case 'amber':
      return cat.includes('amber');
    case 'woody':
      return cat.includes('woody');
    case 'oriental':
      return cat.includes('oriental') || cat.includes('leather') || cat.includes('gourmand');
    default:
      return true;
  }
}
