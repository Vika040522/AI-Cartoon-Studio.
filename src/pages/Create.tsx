import { useState } from 'react';
import { Wand2, Loader2, Film, Tv, Image, Video, Upload, Sparkles } from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { STYLES } from '../lib/demo';
import { supabase } from '../lib/supabase';

const PHOTO_FX = [
  { id: 'anime-3d', label: '3D / Аниме персонаж' },
  { id: 'bg-magic', label: 'Волшебный фон' },
  { id: 'upscale', label: 'Улучшение HD' },
  { id: 'cyberpunk', label: 'Киберпанк / Неон' },
  { id: 'pinterest', label: 'Pinterest Эстетика' },
  { id: 'film-90s', label: 'Плёнка 90-х / Vintage' },
  { id: 'old-money', label: 'Old Money / Глянец' },
  { id: 'soft-glow', label: 'Мягкий свет и боке' },
];

const VIDEO_FX = [
  { id: 'animate-photo', label: 'Оживление фото' },
  { id: 'cartoon-video', label: 'Мультяшный стиль' },
  { id: 'neon-fx', label: 'Неоновые эффекты' },
  { id: 'cinema-slow', label: 'Киноэффект' },
];

const VOICES = [
  { id: "none", label: "Без озвучки" },
  { id: "nova", label: "Женский (мягкий)" },
  { id: "shimmer", label: "Детский / Мультяшный" },
  { id: "onyx", label: "Мужской (диктор)" },
  { id: "fable", label: "Сказочный рассказчик" },
  { id: "echo", label: "Энергичный голос" },
];

type Mode = 'cartoon' | 'series' | 'photo' | 'video';

export function Create({ navigate }: { navigate: (p: string) => void }) {
  const { refreshProjects } = useApp();
  const [title, setTitle] = useState('');
  const [mode, setMode] = useState<Mode>('cartoon');
  const [style, setStyle] = useState('3d');
  const [voice, setVoice] = useState('none');
  const [voiceText, setVoiceText] = useState('');
  const [effect, setEffect] = useState('anime-3d');
  const [synopsis, setSynopsis] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const isMedia = mode === 'photo' || mode === 'video';

  const onMode = (m: Mode) => {
    setMode(m);
    setFile(null);
    setEffect(m === 'photo' ? PHOTO_FX[0].id : VIDEO_FX[0].id);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || (!isMedia && !synopsis.trim()) || (isMedia && !file)) return;
    setBusy(true);
    setMsg('Сохраняем проект и запускаем ИИ...');

    let url = '';
    if (isMedia && file) {
      const ext = file.name.split('.').pop() || 'bin';
      const name = `${Date.now()}.${ext}`;
      const res = await supabase.storage.from('uploads').upload(name, file);
      if (!res.error) {
        url = supabase.storage.from('uploads').getPublicUrl(name).data.publicUrl;
      }
    }

    const { data: proj, error } = await supabase
      .from('projects')
      .insert({
        title: title.trim(),
        kind: mode === 'series' ? 'series' : 'cartoon',
        synopsis: synopsis.trim() || `ИИ-эффект: ${effect}`,
        style: isMedia ? effect : style,
        status: 'generating',
        progress: 10,
      })
      .select()
      .maybeSingle();

    if (error || !proj) {
      setMsg('Ошибка сохранения: ' + (error?.message ?? ''));
      setBusy(false);
      return;
    }

    const { data: fnData, error: fnErr } = await supabase.functions.invoke('generate-ai', {
      body: {
        projectId: proj.id,
        mode,
        effect: isMedia ? effect : style,
        prompt: synopsis.trim(),
        voice,
        voiceText: voiceText.trim(),
        fileUrl: url,
      },
    });

    if (fnErr || fnData?.error) {
      setMsg('Ответ ИИ: ' + (fnData?.error || fnErr?.message));
      await refreshProjects();
      setBusy(false);
      return;
    }

    await refreshProjects();
    setBusy(false);
    navigate('library');
  };

  const modes = [
    { id: 'cartoon' as const, label: 'Мультфильм', Icon: Film },
    { id: 'series' as const, label: 'Сериал', Icon: Tv },
    { id: 'photo' as const, label: 'ИИ-Фото', Icon: Image },
    { id: 'video' as const, label: 'ИИ-Видео', Icon: Video },
  ];

  const fxList = mode === 'photo' ? PHOTO_FX : VIDEO_FX;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-3xl font-bold text-white">ИИ-Студия создания</h1>
      <form onSubmit={submit} className="flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {modes.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onMode(m.id)}
              className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium ${
                mode === m.id ? 'border-violet-500 bg-violet-500/20 text-white' : 'border-white/10 bg-white/5 text-zinc-400'
              }`}
            >
              <m.Icon className="h-4 w-4" />
              {m.label}
            </button>
          ))}
        </div>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Название проекта"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
        />

        {isMedia ? (
          <>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-white/20 bg-white/5 p-6 text-center">
              <Upload className="h-6 w-6 text-violet-400" />
              <span className="text-sm text-white">{file ? file.name : 'Нажмите, чтобы загрузить фото или видео'}</span>
              <input
                type="file"
                accept={mode === 'photo' ? 'image/*' : 'image/*,video/*'}
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>

            <div className="grid grid-cols-2 gap-2">
              {fxList.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setEffect(f.id)}
                  className={`flex items-center gap-2 rounded-xl border p-3 text-left text-sm ${
                    effect === f.id ? 'border-violet-500 bg-violet-500/20 text-white' : 'border-white/10 bg-white/5 text-zinc-400'
                  }`}
                >
                  <Sparkles className="h-4 w-4 text-violet-400" />
                  {f.label}
                </button>
              ))}
            </div>

            <input
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              placeholder="Пожелания к эффекту (необязательно)"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
            />
          </>
        ) : (
          <>
            <textarea
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              rows={4}
              placeholder="Опишите сюжет мультфильма или идею сериала..."
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {STYLES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStyle(s.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium ${
                    style === s.id ? 'border-violet-500 bg-violet-500/20 text-white' : 'border-white/10 bg-white/5 text-zinc-400'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {VOICES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVoice(v.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium border ${
                    voice === v.id ? "border-violet-500 bg-violet-500/20 text-white" : "border-white/10 bg-white/5 text-zinc-400"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
            {voice !== "none" && (
              <textarea
                value={voiceText}
                onChange={(e) => setVoiceText(e.target.value)}
                rows={2}
                placeholder="Введите текст для озвучки (синтез речи)..."
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder:text-zinc-500"
              />
            )}
          </>
        )}
        {msg && <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">{msg}</p>}

        <button
          type="submit"
          disabled={busy || !title.trim() || (!isMedia && !synopsis.trim()) || (isMedia && !file)}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 text-sm font-semibold text-white disabled:opacity-50"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Wand2 className="h-5 w-5" />}
          {busy ? 'Нейросеть работает...' : 'Создать с ИИ'}
        </button>
      </form>
    </div>
  );
}
