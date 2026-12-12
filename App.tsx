import { useCallback, useState } from 'react';
import { CustomBrandAnimation } from '@/components/CustomBrandAnimation';
import { HomePage } from '@/screens/HomePage';
import { MarketPage } from '@/screens/MarketPage';
import { PerfumeDetail, CreateExperienceAnimation } from '@/screens/PerfumeDetail';
import { OrderDemoModal } from '@/components/OrderDemoModal';
import type { Perfume } from '@/lib/perfumes';

type View =
  | { page: 'home' }
  | { page: 'market' }
  | { page: 'detail'; perfume: Perfume; from: 'home' | 'market' };

function RoselApp() {
  const [introDone, setIntroDone] = useState(false);
  const [view, setView] = useState<View>({ page: 'home' });
  const [createAnim, setCreateAnim] = useState<Perfume | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);

  const finishIntro = useCallback(() => setIntroDone(true), []);

  if (!introDone) {
    return <CustomBrandAnimation onDone={finishIntro} />;
  }

  return (
    <>
      {view.page === 'home' ? (
        <div className="animate-fade-in">
          <HomePage
            onViewPerfume={(p) => {
              setView({ page: 'detail', perfume: p, from: 'home' });
              window.scrollTo(0, 0);
            }}
            onOpenMarket={() => {
              setView({ page: 'market' });
              window.scrollTo(0, 0);
            }}
          />
        </div>
      ) : view.page === 'market' ? (
        <div className="animate-fade-in">
          <MarketPage
            onViewPerfume={(p) => {
              setView({ page: 'detail', perfume: p, from: 'market' });
              window.scrollTo(0, 0);
            }}
            onBack={() => {
              setView({ page: 'home' });
              window.scrollTo(0, 0);
            }}
          />
        </div>
      ) : (
        <div className="animate-fade-in" key={view.perfume.id}>
          <PerfumeDetail
            perfume={view.perfume}
            onBack={() => {
              setView({ page: view.from });
              window.scrollTo(0, 0);
            }}
            onCreate={() => setCreateAnim(view.perfume)}
            onOrder={() => setOrderOpen(true)}
          />
        </div>
      )}

      {createAnim && (
        <CreateExperienceAnimation perfume={createAnim} onDone={() => setCreateAnim(null)} />
      )}

      <OrderDemoModal open={orderOpen} onClose={() => setOrderOpen(false)} />
    </>
  );
}

export default function App() {
  return <RoselApp />;
}
