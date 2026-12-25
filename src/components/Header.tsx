import { useState } from 'react';
import {
  Sparkles,
  Menu,
  X,
  Film,
  Library,
  User,
  Users,
  CreditCard,
  LogOut,
} from 'lucide-react';
import { useApp } from '../lib/AppContext';

type Props = {
  page: string;
  navigate: (p: string) => void;
};

const PUBLIC_LINKS = [
  { id: 'home', label: 'Главная', icon: Sparkles },
  { id: 'pricing', label: 'Тарифы', icon: CreditCard },
];

const AUTH_LINKS = [
  { id: 'home', label: 'Главная', icon: Sparkles },
  { id: 'create', label: 'Создать', icon: Film },
  { id: 'library', label: 'Библиотека', icon: Library },
  { id: 'characters', label: 'Персонажи', icon: Users },
  { id: 'pricing', label: 'Тарифы', icon: CreditCard },
];

export function Header({ page, navigate }: Props) {
  const { user, signOut } = useApp();
  const [open, setOpen] = useState(false);

  const links = user ? AUTH_LINKS : PUBLIC_LINKS;

  const go = (p: string) => {
    navigate(p);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#120a24]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button onClick={() => go('home')} className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 transition-transform group-hover:scale-105">
            <Sparkles className="h-5 w-5 text-white" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">
            AI Cartoon <span className="text-violet-400">Studio</span>
          </span>
        </button>

        {user && (
          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  page === l.id
                    ? 'bg-violet-500/20 text-violet-300'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {user ? (
            <div className="hidden items-center gap-2 md:flex">
              <button
                onClick={() => go('dashboard')}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  page === 'dashboard'
                    ? 'bg-violet-500/20 text-violet-300'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <User className="h-4 w-4" />
                Кабинет
              </button>
              <button
                onClick={signOut}
                title="Выйти"
                className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <button
                onClick={() => go('login')}
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                Вход
              </button>
              <button
                onClick={() => go('register')}
                className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500 hover:shadow-violet-500/40"
              >
                Регистрация
              </button>
            </div>
          )}

          <button
            className="rounded-lg p-2 text-zinc-200 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#120a24] px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                  page === l.id ? 'bg-violet-500/20 text-violet-300' : 'text-zinc-300'
                }`}
              >
                <l.icon className="h-4 w-4" />
                {l.label}
              </button>
            ))}
            {user ? (
              <>
                <button
                  onClick={() => go('dashboard')}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300"
                >
                  <User className="h-4 w-4" />
                  Кабинет
                </button>
                <button
                  onClick={signOut}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300"
                >
                  <LogOut className="h-4 w-4" />
                  Выйти
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => go('login')}
                  className="mt-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white"
                >
                  Вход
                </button>
                <button
                  onClick={() => go('register')}
                  className="rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  Регистрация
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
