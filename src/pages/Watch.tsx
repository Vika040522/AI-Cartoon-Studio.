import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Trash2,
  Loader2,
  Play,
  Clock,
  Film,
  Tv,
  Hourglass,
} from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { STYLE_LABEL } from '../lib/demo';

type Props = {
  projectId: string | null;
  navigate: (p: string) => void;
};

function formatDuration(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

export function Watch({ projectId, navigate }: Props) {
  const { projects, projectsLoading, deleteProject } = useApp();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const project = projects.find((p) => p.id === projectId) ?? null;

  useEffect(() => {
    if (!project && !projectsLoading) {
      navigate('library');
    }
  }, [project, projectsLoading, navigate]);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    );
  }

  const isReady = project.status === 'ready';
  const hasVideo = Boolean(project.video_url);

  const download = async () => {
    if (!project.video_url) return;
    setDownloading(true);
    try {
      const res = await fetch(project.video_url);
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.title}.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {
      window.open(project.video_url, '_blank');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <button
        onClick={() => navigate('library')}
        className="flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Назад в библиотеку
      </button>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-white sm:text-3xl">{project.title}</h1>
            <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs text-zinc-300">
              {STYLE_LABEL[project.style] ?? project.style}
            </span>
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-zinc-400">
            {project.kind === 'series' ? (
              <>
                <Tv className="h-4 w-4" /> Сериал · {project.episodes?.length ?? 0} сер.
              </>
            ) : (
              <>
                <Film className="h-4 w-4" /> Мультфильм
              </>
            )}
          </p>
        </div>
        <button
          onClick={() => setConfirmOpen(true)}
          className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 px-4 py-2.5 text-sm font-medium text-red-300 transition-colors hover:bg-red-500/10"
        >
          <Trash2 className="h-4 w-4" />
          Удалить
        </button>
      </div>

      {/* Player / state */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-black">
        {!isReady ? (
          <div className="flex aspect-video flex-col items-center justify-center gap-4 bg-gradient-to-br from-violet-950/60 to-black px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Film className="h-7 w-7 text-zinc-500" />
            </span>
            <p className="text-lg font-semibold text-white">
              {project.status === 'generating'
                ? 'Генерация остановилась'
                : project.status === 'draft'
                ? 'Видео ещё не создано'
                : 'Видео недоступно'}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              {project.status === 'generating'
                ? 'Этот проект был запущен, когда настоящий ИИ-сервис генерации видео ещё не был подключён, поэтому прогресс не продвигается.'
                : 'Настоящий ИИ-сервис генерации видео ещё не подключён, поэтому ролик не создан. Проект сохранён, и видео появится здесь после интеграции сервиса.'}
            </p>
          </div>
        ) : hasVideo ? (
          <video
            ref={videoRef}
            src={project.video_url!}
            poster={project.poster_url ?? undefined}
            controls
            playsInline
            className="aspect-video w-full"
          />
        ) : (
          <div className="flex aspect-video flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Film className="h-7 w-7 text-zinc-500" />
            </span>
            <p className="text-lg font-semibold text-white">Видео пока не создано</p>
            <p className="max-w-md text-sm text-zinc-400">
              Проект отмечен как готовый, но файла рендера нет — возможно, он был создан до подключения ИИ-сервиса.
            </p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        {isReady && hasVideo ? (
          <>
            <button
              onClick={() => videoRef.current?.play()}
              className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-colors hover:bg-violet-500"
            >
              <Play className="h-4 w-4" />
              Просмотреть
            </button>
            <button
              onClick={download}
              disabled={downloading}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:opacity-60"
            >
              {downloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              {downloading ? 'Скачиваем…' : 'Скачать'}
            </button>
          </>
        ) : (
          <button
            disabled
            title="Настоящая ИИ-генерация видео ещё не подключена"
            className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-zinc-500"
          >
            <Hourglass className="h-4 w-4" />
            Видео ещё не создано — ИИ-генерация не подключена
          </button>
        )}
      </div>

      {/* Synopsis */}
      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <h2 className="font-semibold text-white">Описание</h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.synopsis}</p>
      </div>

      {/* Episodes for series */}
      {project.kind === 'series' && (project.episodes?.length ?? 0) > 0 && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="font-semibold text-white">Серии</h2>
          <div className="mt-4 flex flex-col gap-2">
            {project.episodes!.map((e) => (
              <div
                key={e.id}
                className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3"
              >
                <span className="text-sm font-semibold text-violet-400">Э{e.number}</span>
                <p className="min-w-0 flex-1 truncate text-sm text-white">{e.title}</p>
                {e.status === 'ready' ? (
                  <span className="flex shrink-0 items-center gap-1 text-xs text-zinc-500">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(e.duration_sec)}
                  </span>
                ) : e.status === 'generating' ? (
                  <span className="flex shrink-0 items-center gap-1 text-xs text-amber-300">
                    генерация остановилась
                  </span>
                ) : (
                  <span className="shrink-0 text-xs text-zinc-500">черновик</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#1d1233] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-white">Удалить проект?</h3>
            <p className="mt-2 text-sm text-zinc-400">
              «{project.title}» будет удалён вместе со всеми сериями безвозвратно.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                className="flex-1 rounded-xl border border-white/15 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/5"
              >
                Отмена
              </button>
              <button
                onClick={async () => {
                  await deleteProject(project.id);
                  setConfirmOpen(false);
                  navigate('library');
                }}
                className="flex-1 rounded-xl bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-500"
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
