import { useState } from 'react';
import { Users, Loader2, Trash2, Mic, Sparkles } from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { VOICES } from '../lib/demo';

const APPEARANCE_IDEAS = [
  'Лисёнок в оранжевом плаще с золотой кнопкой и хитрым прищуром',
  'Робот-повар на гусеницах, вместо рук — венчик и половник',
  'Русалка с чешуёй цвета морской волны и короной из кораллов',
];

export function Characters() {
  const { characters, createCharacter, deleteCharacter } = useApp();
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [description, setDescription] = useState('');
  const [appearance, setAppearance] = useState('');
  const [voice, setVoice] = useState(VOICES[0].id);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !appearance.trim()) return;
    setBusy(true);
    await createCharacter({
      name: name.trim(),
      role: role.trim() || 'Персонаж',
      description: description.trim(),
      appearance: appearance.trim(),
      voice_id: voice,
    });
    setBusy(false);
    setName('');
    setRole('');
    setDescription('');
    setAppearance('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Генератор персонажей</h1>
        <p className="mt-2 text-zinc-400">
          Опишите героя — ИИ создаст его внешний вид и закрепит за ним голос.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Form */}
        <form onSubmit={submit} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Имя героя *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Например: Лиса Алиса"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Роль в истории</label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Главный герой, злодей, друг…"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Характер и описание</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Весёлый и смелый, любит приключения…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-500/60"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Внешность *</label>
            <textarea
              value={appearance}
              onChange={(e) => setAppearance(e.target.value)}
              rows={3}
              placeholder="Рыжая лиса в фиолетовом плаще, большие зелёные глаза…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-500/60"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {APPEARANCE_IDEAS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAppearance(a.replace('(Vertex)', ''))}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-400 hover:border-violet-500/40 hover:text-white"
                >
                  {a.slice(0, 30)}…
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-zinc-300">Голос озвучки</label>
            <div className="grid grid-cols-2 gap-2">
              {VOICES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVoice(v.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition-all ${
                    voice === v.id
                      ? 'border-violet-500 bg-violet-500/15'
                      : 'border-white/10 bg-white/5 hover:border-white/25'
                  }`}
                >
                  <span className="text-lg">{v.emoji}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-white">{v.name}</span>
                    <span className="block truncate text-xs text-zinc-500">{v.accent}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <button
            type="submit"
            disabled={busy || !name.trim() || !appearance.trim()}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Создать персонажа
          </button>
        </form>

        {/* List */}
        <div className="lg:col-span-3">
          {characters.length === 0 ? (
            <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
              <Users className="h-10 w-10 text-zinc-600" />
              <p className="mt-4 text-zinc-400">Персонажей пока нет.</p>
              <p className="mt-1 text-sm text-zinc-500">Создайте первого героя — он появится здесь.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {characters.map((c) => {
                const v = VOICES.find((x) => x.id === c.voice_id);
                return (
                  <div
                    key={c.id}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-violet-500/30"
                  >
                    <div className="relative h-40">
                      {c.image_url ? (
                        <img src={c.image_url} alt={c.name} className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-900/40 to-fuchsia-900/25">
                          <Users className="h-9 w-9 text-violet-400/60" />
                        </div>
                      )}
                      {v && (
                        <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-xs text-white backdrop-blur">
                          <Mic className="h-3 w-3 text-violet-300" />
                          {v.emoji} {v.name}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold text-white">{c.name}</h3>
                          {c.role && <p className="text-xs text-violet-300">{c.role}</p>}
                        </div>
                        <button
                          onClick={() => deleteCharacter(c.id)}
                          className="shrink-0 text-zinc-500 transition-colors hover:text-red-400"
                          title="Удалить"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      {c.description && (
                        <p className="mt-2 text-sm text-zinc-400">{c.description}</p>
                      )}
                      {c.appearance && (
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                          {c.appearance}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
