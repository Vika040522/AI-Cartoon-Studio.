import { useState } from 'react';
import { Wand2, Loader2, Film, Tv, Info, Lightbulb } from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { STYLES } from '../lib/demo';

const IDEAS = [
  'Кот-космонавт летит на Марс и берёт с собой дружелюбного робота.',
  'Девочка находит волшебный альбом, рисунки в котором оживают ночью.',
  'Дракончик боится огня, пока не спасает деревню от ледяного вихря.',
];

export function Create({ navigate }: { navigate: (p: string) => void }) {
  const { createProject } = useApp();
  const [title, setTitle] = useState('');
  const [kind, setKind] = useState<'cartoon' | 'series'>('cartoon');
  const [style, setStyle] = useState('3d');
  const [synopsis, setSynopsis] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !synopsis.trim()) return;
    setBusy(true);
    await createProject({ title: title.trim(), kind, synopsis: synopsis.trim(), style });
    setBusy(false);
    navigate('library');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Создать мультфильм</h1>
        <p className="mt-2 text-zinc-400">
          Опишите идею — ИИ напишет сценарий, соберёт сцены и озвучит героев.
        </p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Название</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Космический Китёнок"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Формат</label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'cartoon', label: 'Мультфильм', icon: Film },
                  { id: 'series', label: 'Сериал', icon: Tv },
                ] as const
              ).map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setKind(k.id)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-medium transition-all ${
                    kind === k.id
                      ? 'border-violet-500 bg-violet-500/15 text-white'
                      : 'border-white/10 bg-white/5 text-zinc-400 hover:border-white/25'
                  }`}
                >
                  <k.icon className="h-4 w-4" />
                  {k.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">
            {kind === 'series' ? 'Идея сериала' : 'Сюжет мультфильма'}
          </label>
          <textarea
            value={synopsis}
            onChange={(e) => setSynopsis(e.target.value)}
            rows={5}
            placeholder={
              kind === 'series'
                ? 'Опишите мир, героев и общую линию сериала…'
                : 'Опишите, что происходит в мультфильме: герои, место, событие…'
            }
            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm leading-relaxed text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-violet-500/60"
          />
          <div className="mt-3 flex flex-col gap-2">
            <span className="flex items-center gap-1.5 text-xs text-zinc-500">
              <Lightbulb className="h-3.5 w-3.5" />
              Не знаете, с чего начать? Попробуйте идею:
            </span>
            <div className="flex flex-wrap gap-2">
              {IDEAS.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => setSynopsis(idea)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
                >
                  {idea.length > 44 ? idea.slice(0, 44) + '…' : idea}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-zinc-300">Стиль анимации</label>
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStyle(s.id)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                  style === s.id
                    ? 'border-violet-500 bg-violet-500/15 text-white'
                    : 'border-white/10 bg-white/5 text-zinc-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p className="text-sm text-zinc-300">
            Проект будет сохранён в библиотеке как черновик. Настоящий ИИ-сервис генерации видео
            пока не подключён, поэтому ролик появится после его интеграции.
          </p>
        </div>

        <button
          type="submit"
          disabled={busy || !title.trim() || !synopsis.trim()}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wand2 className="h-5 w-5" />}
          {busy ? 'Сохраняем…' : 'Сохранить проект'}
        </button>
      </form>
    </div>
  );
}
