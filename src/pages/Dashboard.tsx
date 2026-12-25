import {
  User as UserIcon,
  Film,
  Tv,
  Users,
  Zap,
  LogOut,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { PLANS } from '../lib/demo';

type Props = { navigate: (p: string) => void };

export function Dashboard({ navigate }: Props) {
  const { user, projects, characters, plan, signOut } = useApp();

  const openProject = (p: { id: string; status: string }) => {
    if (p.status === 'ready') navigate(`watch/${p.id}`);
  };

  const cartoons = projects.filter((p) => p.kind === 'cartoon');
  const series = projects.filter((p) => p.kind === 'series');
  const ready = projects.filter((p) => p.status === 'ready');
  const currentPlan = PLANS.find((p) => p.id === plan.plan) ?? PLANS[0];
  const pct = Math.min(100, Math.round((plan.credits / plan.total) * 100));

  const stats = [
    { icon: Film, label: 'Мультфильмы', value: cartoons.length },
    { icon: Tv, label: 'Сериалы', value: series.length },
    { icon: CheckCircle2, label: 'Готовых работ', value: ready.length },
    { icon: Users, label: 'Персонажей', value: characters.length },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-bold text-white shadow-lg shadow-violet-500/30">
            {(user?.email ?? 'П')[0].toUpperCase()}
          </span>
          <div>
            <h1 className="text-2xl font-bold text-white">Личный кабинет</h1>
            <p className="text-sm text-zinc-400">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={signOut}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Выйти
        </button>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <s.icon className="h-5 w-5 text-violet-400" />
            <p className="mt-3 text-3xl font-bold text-white">{s.value}</p>
            <p className="text-sm text-zinc-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        {/* Credits + plan */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          <div className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-600/15 to-fuchsia-600/10 p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Zap className="h-4 w-4 text-violet-300" />
                Кредиты
              </h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-violet-200">
                Тариф «{currentPlan.name}»
              </span>
            </div>
            <p className="mt-4 text-4xl font-bold text-white">
              {plan.credits}
              <span className="text-base font-normal text-zinc-400"> / {plan.total}</span>
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <button
              onClick={() => navigate('pricing')}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Пополнить кредиты
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h2 className="font-semibold text-white">Быстрые действия</h2>
            <div className="mt-4 flex flex-col gap-2">
              {[
                { id: 'create', label: 'Создать мультфильм', icon: Film },
                { id: 'characters', label: 'Новый персонаж', icon: Users },
                { id: 'library', label: 'Библиотека проектов', icon: Tv },
              ].map((a) => (
                <button
                  key={a.id}
                  onClick={() => navigate(a.id)}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-violet-500/40 hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <a.icon className="h-4 w-4 text-violet-400" />
                    {a.label}
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-500" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recent projects */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white">Последние проекты</h2>
            <button
              onClick={() => navigate('library')}
              className="text-sm font-medium text-violet-400 hover:text-violet-300"
            >
              Все проекты
            </button>
          </div>
          {projects.length === 0 ? (
            <div className="mt-6 flex flex-col items-center rounded-xl border border-dashed border-white/15 py-10 text-center">
              <Film className="h-8 w-8 text-zinc-600" />
              <p className="mt-3 text-sm text-zinc-400">Здесь появятся ваши мультфильмы</p>
              <button
                onClick={() => navigate('create')}
                className="mt-4 rounded-lg bg-violet-600 px-5 py-2 text-sm font-semibold text-white hover:bg-violet-500"
              >
                Создать первый
              </button>
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-3">
              {projects.slice(0, 5).map((p) => (
                <button
                  key={p.id}
                  onClick={() => openProject(p)}
                  title={p.status === 'ready' ? 'Открыть просмотр' : 'Мультфильм ещё не готов'}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition-colors hover:border-violet-500/30"
                >
                  <div className="h-12 w-20 shrink-0 overflow-hidden rounded-lg bg-violet-900/30">
                    {p.poster_url && (
                      <img src={p.poster_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-white">{p.title}</p>
                    <p className="text-xs text-zinc-500">
                      {p.kind === 'series' ? `Сериал · ${p.episodes?.length ?? 0} сер.` : 'Мультфильм'} ·{' '}
                      {p.status === 'ready'
                        ? 'готов'
                        : p.status === 'generating'
                        ? 'генерация остановилась'
                        : 'черновик'}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-500" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
