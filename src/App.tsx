import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RentalProvider, useRental } from './context/RentalContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EquipmentDetailPage } from './pages/EquipmentDetailPage';
import { EquipmentPage } from './pages/EquipmentPage';
import { HomePage } from './pages/HomePage';
import { RentalBasketPage } from './pages/RentalBasketPage';

function getCurrentRoute(): { pathname: string; search: string; hash: string } {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
    hash: window.location.hash || '',
  };
}

const AppShell: React.FC = () => {
  const [route, setRoute] = useState(getCurrentRoute);
  const { toastMessage, dismissToast } = useRental();

  const navigate = useCallback((to: string) => {
    const [pathAndQuery, hashPart] = to.split('#');
    const [pathname, searchPart] = (pathAndQuery || '/').split('?');
    const cleanPath = pathname || '/';
    const search = searchPart ? `?${searchPart}` : '';
    const hash = hashPart ? `#${hashPart}` : '';

    window.history.pushState({}, '', `${cleanPath}${search}${hash}`);
    setRoute({ pathname: cleanPath, search, hash });

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync document title per page
  useEffect(() => {
    const path = route.pathname;
    if (path === '/equipment') {
      document.title = 'Browse Equipment | RockyRent Gear';
    } else if (path.startsWith('/equipment/')) {
      document.title = 'Equipment Details | RockyRent Gear';
    } else if (path === '/basket') {
      document.title = 'Rental Basket | RockyRent Gear';
    } else if (path === '/about') {
      document.title = 'About Us | RockyRent Gear';
    } else if (path === '/contact') {
      document.title = 'Contact Us | RockyRent Gear';
    } else {
      document.title = 'RockyRent Gear — Get the Gear. Get the Job Done.';
    }
  }, [route.pathname]);

  const searchParams = new URLSearchParams(route.search);
  const categoryParam = searchParams.get('category');

  const renderPage = () => {
    const path = route.pathname;

    if (path === '/equipment') {
      return <EquipmentPage initialCategory={categoryParam} onNavigate={navigate} />;
    }

    if (path.startsWith('/equipment/')) {
      const slug = path.replace('/equipment/', '').replace(/\/+$/, '');
      return <EquipmentDetailPage slug={slug} onNavigate={navigate} />;
    }

    if (path === '/basket') {
      return <RentalBasketPage onNavigate={navigate} />;
    }

    if (path === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (path === '/contact') {
      return <ContactPage />;
    }

    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#222222]">
      <Header currentPath={route.pathname} onNavigate={navigate} />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      {/* Accessible Basket Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 max-w-sm bg-[#222222] text-white px-4 py-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#F97316] shrink-0" aria-hidden="true" />
          <div className="text-xs sm:text-sm flex-1 leading-snug">
            <p>{toastMessage}</p>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                navigate('/basket');
              }}
              className="text-[#F97316] font-semibold hover:underline mt-0.5 cursor-pointer"
            >
              View Rental Basket →
            </button>
          </div>
          <button
            type="button"
            onClick={dismissToast}
            className="text-gray-400 hover:text-white p-1 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <RentalProvider>
      <AppShell />
    </RentalProvider>
  );
}
