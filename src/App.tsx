import { useEffect } from 'react';
import { AppProvider, useApp } from './lib/AppContext';
import { Header } from './components/Header';
import { Series } from './pages/Series';
import { Toast } from './components/Toast';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Create } from './pages/Create';
import { Library } from './pages/Library';
import { Watch } from './pages/Watch';
import { Characters } from './pages/Characters';
import { Dashboard } from './pages/Dashboard';
import { Pricing } from './pages/Pricing';
import { Loader2 } from 'lucide-react';

const AUTH_PAGES = ['create', 'library', 'characters', 'dashboard', 'watch'];

function Shell() {
  const { user, loading, page, navigate } = useApp();
  const watchId = page.startsWith('watch/') ? page.slice(6) : null;
const seriesId = page.startsWith('series/') ? page.slice(7) : null;

  useEffect(() => {
    const onHash = () => navigate(window.location.hash.replace('#', '') || 'home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0716]">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    );
  }

  let content: React.ReactNode;
const isSeriesPage = Boolean(seriesId);
const needsAuth =
  AUTH_PAGES.includes(page) ||
  page.startsWith('watch/') ||
  isSeriesPage;

if (needsAuth && !user) {
  content = <Auth mode="login" />;
} else if (isSeriesPage) {
  content = <Series projectId={seriesId} navigate={navigate} />;
} else {
  switch (page) {
      case 'login':
        content = user ? <Dashboard navigate={navigate} /> : <Auth mode="login" />;
        break;
      case 'register':
        content = user ? <Dashboard navigate={navigate} /> : <Auth mode="register" />;
        break;
      case 'create':
        content = <Create navigate={navigate} />;
        break;
      case 'library':
        content = <Library />;
        break;
      case 'series':
        content = <Series projectId={null}    navigate={navigate} />;
        break;
      case 'watch':
        content = <Watch projectId={watchId} navigate={navigate} />;
        break;
      case 'characters':
        content = <Characters />;
        break;
      case 'dashboard':
        content = <Dashboard navigate={navigate} />;
        break;
      case 'pricing':
        content = <Pricing />;
        break;
      default:
        content = <Landing navigate={navigate} />;
    }
  }

  return (
    <div className="min-h-screen bg-[#0d0716] text-zinc-100">
      <Header page={page} navigate={navigate} />
      <main>{content}</main>
      <footer className="border-t border-white/10 py-8 text-center text-xs text-zinc-600">
        AI Cartoon Studio · Мультфильмы и сериалы с помощью искусственного интеллекта
      </footer>
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
