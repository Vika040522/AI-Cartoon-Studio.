import { useState } from 'react';
import { Sparkles, Loader2, Mail, Lock, User as UserIcon } from 'lucide-react';
import { useApp } from '../lib/AppContext';

type Mode = 'login' | 'register';

export function Auth({ mode }: { mode: Mode }) {
  const { signIn, signUp, navigate, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError('Заполните e-mail и пароль.');
      return;
    }
    if (password.length < 6) {
      setError('Пароль должен быть не короче 6 символов.');
      return;
    }
    setBusy(true);
    const err = mode === 'login' ? await signIn(email.trim(), password) : await signUp(email.trim(), password);
    setBusy(false);
    if (err) {
      setError(
        err.includes('Invalid login')
          ? 'Неверный e-mail или пароль.'
          : err.includes('already registered')
          ? 'Пользователь с таким e-mail уже зарегистрирован.'
          : err
      );
      return;
    }
    showToast(mode === 'login' ? 'С возвращением!' : 'Аккаунт создан — добро пожаловать!');
    navigate('dashboard');
  };

  const isLogin = mode === 'login';

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-md flex-col justify-center px-4 py-12">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(500px circle at 50% 30%, rgba(139,92,246,0.15), transparent 65%)',
        }}
      />
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl shadow-black/30">
        <div className="mb-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30">
            <Sparkles className="h-6 w-6 text-white" />
          </span>
          <h1 className="mt-4 text-2xl font-bold text-white">
            {isLogin ? 'Вход в студию' : 'Создание аккаунта'}
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {isLogin
              ? 'Продолжите работу над своими мультфильмами'
              : 'Первые 60 кредитов — бесплатно, карта не нужна'}
          </p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          {!isLogin && (
            <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:border-violet-500/60">
              <UserIcon className="h-4 w-4 shrink-0 text-zinc-500" />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ваше имя (необязательно)"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </label>
          )}
          <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:border-violet-500/60">
            <Mail className="h-4 w-4 shrink-0 text-zinc-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Электронная почта"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </label>
          <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 focus-within:border-violet-500/60">
            <Lock className="h-4 w-4 shrink-0 text-zinc-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Пароль"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </label>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500 disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-400">
          {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
          <button
            onClick={() => navigate(isLogin ? 'register' : 'login')}
            className="font-medium text-violet-400 hover:text-violet-300"
          >
            {isLogin ? 'Зарегистрироваться' : 'Войти'}
          </button>
        </p>
      </div>
    </div>
  );
}
