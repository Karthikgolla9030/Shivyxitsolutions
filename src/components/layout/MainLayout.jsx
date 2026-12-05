import { useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageAnimations } from '../../hooks/usePageAnimations';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { Header } from './Header';
import { Footer } from './Footer';

export function MainLayout({ children }) {
  const { pathname, search } = useLocation();
  const mainRef = useRef(null);

  useSmoothScroll();
  usePageAnimations(mainRef, `${pathname}${search}`);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Header />
      <main ref={mainRef} id="top" className="flex-1">
        <div key={`${pathname}${search}`} className="animate-page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
