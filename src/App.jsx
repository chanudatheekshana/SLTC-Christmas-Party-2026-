import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AudioPlayer } from './components/AudioPlayer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Snowflakes } from './components/Snowflakes';
import { HomePage } from './pages/HomePage';

const TicketsPage = lazy(() =>
  import('./pages/TicketsPage').then((m) => ({ default: m.TicketsPage }))
);
const SponsorTierPage = lazy(() =>
  import('./pages/SponsorTierPage').then((m) => ({ default: m.SponsorTierPage }))
);

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const scrollToTarget = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const timer = setTimeout(scrollToTarget, 60);
        return () => clearTimeout(timer);
      }
      return undefined;
    }

    // Ensure /tickets and /sponsors/* always open at the top
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function RouteFallback() {
  return (
    <main id="main-content" className="section">
      <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading...
      </div>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="page-backdrop" aria-hidden="true" />
      <Snowflakes />
      <ScrollManager />
      <Navbar />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/sponsors/:tier" element={<SponsorTierPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Suspense>
      <Footer />
      <AudioPlayer />
    </BrowserRouter>
  );
}

export default App;
