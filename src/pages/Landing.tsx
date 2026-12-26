import {
  Sparkles,
  Image,
  Video,
  Wand2,
  Users,
  Mic,
  MonitorPlay,
  Clapperboard,
  ArrowRight,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { DEMO_POSTERS, STYLES } from '../lib/demo';

type Props = { navigate: (p: string) => void };

const FEATURES = [
  {
    icon: Wand2,
    title: 'Мультфильм по тексту',
    text: 'Опишите сюжет словами — ИИ напишет сценарий, раскадрует сцены и соберёт готовый ролик.',
  },
  {
    icon: Clapperboard,
    title: 'Сериалы с сериями',
    text: 'Создавайте многосерийные истории: единый мир, персонажи и стиль в каждой серии.',
  },
  {
    icon: Image,
    title: "ИИ-Фото и обработка",
    text: "3D и аниме-перерисовка, волшебный фон, киберпанк и улучшение качества до HD.",
  },
  {
    icon: Video,
    title: "ИИ-Видео и оживление",
    text: "Оживление любых фото, мультяшный стиль, неоновые эффекты и киноэффект.",
  },
  {
    icon: Users,
    title: 'Генератор персонажей',
    text: 'Герои, злодеи, второстепенные роли — консистентный внешний вид во всех сценах.',
  },
  {
    icon: Mic,
    title: 'Голоса и озвучка',
    text: 'Библиотека голосов на русском и других языках, подбор тембра под каждого героя.',
  },
  {
    icon: MonitorPlay,
    title: 'Любые стили',
    text: '3D, аниме, классическая 2D, пластилин, акварель и комикс — один клик.',
  },
  {
    icon: Sparkles,
    title: 'Готово за минуты',
    text: 'Никакой студии и команды: от идеи до финального рендера — в несколько шагов.',
  },
];

export function Landing({ navigate }: Props) {
  const { user } = useApp();

  const goCreate = () => navigate(user ? 'create' : 'register');

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(600px circle at 20% 20%, rgba(139,92,246,0.25), transparent 60%), radial-gradient(700px circle at 80% 60%, rgba(217,70,239,0.18), transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
              <Sparkles className="h-3.5 w-3.5" />
              Мультфильмы, аниме и сериалы с помощью ИИ
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
              Ваша анимационная студия —{' '}
              <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                в одном окне
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              Придумайте историю — и получите готовый мультфильм. Сценарий, персонажи, озвучка
              и монтаж создаются искусственным интеллектом за несколько минут.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={goCreate}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-violet-600/30 transition-all hover:bg-violet-500 hover:shadow-violet-500/40 sm:w-auto"
              >
                Создать мультфильм
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                onClick={() => navigate('pricing')}
                className="w-full rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                Смотреть тарифы
              </button>
            </div>
          </div>

          {/* Posters strip */}
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {DEMO_POSTERS.slice(0, 3).map((src, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40"
              >
                <img
                  src={src}
                  alt="Пример сцены"
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                    <Play className="h-5 w-5 text-white" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
          Всё для анимации — без студии
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-zinc-400">
          От первой строчки сценария до озвученного ролика: платформа закрывает весь путь.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all hover:border-violet-500/40 hover:bg-violet-500/[0.06]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-fuchsia-500/25 text-violet-300 transition-transform group-hover:scale-110">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Styles */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">Стили анимации</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {STYLES.map((s) => (
              <span
                key={s.id}
                className="rounded-full border border-violet-500/25 bg-violet-500/10 px-5 py-2.5 text-sm font-medium text-violet-200 transition-colors hover:bg-violet-500/20"
              >
                {s.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/25 bg-gradient-to-br from-violet-600/20 via-[#1a0f30] to-fuchsia-600/15 px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Готовы оживить свою историю?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-zinc-300">
            Первые 60 кредитов — бесплатно. Хватит на несколько полноценных мультфильмов.
          </p>
          <ul className="mx-auto mt-6 flex max-w-md flex-col gap-2 text-left text-sm text-zinc-300">
            {['Без навыков рисования и монтажа', 'Готовый ролик за минуты', 'Работает на телефоне и компьютере'].map(
              (t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-400" />
                  {t}
                </li>
              )
            )}
          </ul>
          <button
            onClick={goCreate}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-violet-600/30 transition-all hover:bg-violet-500"
          >
            Начать бесплатно
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
