import { useState } from 'react';
import {
  Film,
  Tv,
  Clock,
  Plus,
  Trash2,
  Loader2,
  Play,
  ChevronDown,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { Project } from '../lib/types';
import { STYLE_LABEL } from '../lib/demo';

export function Library() {
  const { projects, projectsLoading, deleteProject, deleteEpisode, addEpisode, navigate } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [epTitle, setEpTitle] = useState('');
  const [epSynopsis, setEpSynopsis] = useState('');
  const [addingFor, setAddingFor] = useState<string | null>(null);

  const statusBadge = (status: string) => {
    if (status === 'ready')
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
          <CheckCircle2 className="h-3 w-3" /> Готов
        </span>
      );
    if (status === 'generating')
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300">
          <Loader2 className="h-3 w-3 animate-spin" /> Генерация остановилась
        </span>
      );
    return (
      <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-zinc-300">Черновик</span>
    );
  };

  if (projectsLoading && projects.length === 0) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Библиотека проектов</h1>
          <p className="mt-2 text-zinc-400">Ваши мультфильмы и сериалы</p>
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
          <Film className="mx-auto h-10 w-10 text-zinc-600" />
          <p className="mt-4 text-zinc-400">Пока нет ни одного проекта.</p>
          <p className="mt-1 text-sm text-zinc-500">Создайте первый мультфильм — это займёт пару минут.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              open={openId === p.id}
              onToggle={() => setOpenId(openId === p.id ? null : p.id)}
              statusBadge={statusBadge}
              onWatch={() => navigate(p.kind === 'series' ? `series/${p.id}` : `watch/${p.id}`)}
              onDelete={() => setConfirmId(p.id)}
              addingFor={addingFor}
              setAddingFor={setAddingFor}
              epTitle={epTitle}
              setEpTitle={setEpTitle}
              epSynopsis={epSynopsis}
              setEpSynopsis={setEpSynopsis}
              onAddEpisode={async () => {
                if (!epTitle.trim() || !addingFor) return;
                await addEpisode(addingFor, epTitle.trim(), epSynopsis.trim());
                setEpTitle('');
                setEpSynopsis('');
                setAddingFor(null);
              }}
              onDeleteEpisode={deleteEpisode}
            />
          ))}
        </div>
      )}

      {confirmId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirmId(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#1d1233] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-white">Удалить проект?</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Проект, его серии и связанные персонажи будут удалены безвозвратно.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmId(null)}
                className="flex-1 rounded-xl border border-white/15 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/5"
              >
                Отмена
              </button>
              <button
                onClick={async () => {
                  await deleteProject(confirmId);
                  setConfirmId(null);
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

type CardProps = {
  project: Project;
  open: boolean;
  onToggle: () => void;
  onWatch: () => void;
  statusBadge: (s: string) => React.ReactNode;
  onDelete: () => void;
  addingFor: string | null;
  setAddingFor: (v: string | null) => void;
  epTitle: string;
  setEpTitle: (v: string) => void;
  epSynopsis: string;
  setEpSynopsis: (v: string) => void;
  onAddEpisode: () => void;
  onDeleteEpisode: (id: string) => void;
};

function ProjectCard(p: CardProps) {
  const { project: pr } = p;
  const canWatch = pr.status === 'ready';
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-violet-500/30">
      <button
        onClick={p.onWatch}
        disabled={!canWatch}
        className="relative block aspect-video w-full text-left"
        title={canWatch ? 'Открыть просмотр' : 'Мультфильм ещё не готов'}
      >
        {pr.poster_url ? (
          <img src={pr.poster_url} alt={pr.title} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-900/40 to-fuchsia-900/30">
            {pr.kind === 'series' ? <Tv className="h-10 w-10 text-violet-400/60" /> : <Film className="h-10 w-10 text-violet-400/60" />}
          </div>
        )}
        {canWatch && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 shadow-xl shadow-violet-600/40">
              <Play className="h-6 w-6 text-white" />
            </span>
          </span>
        )}
        <div className="absolute left-3 top-3">
          {p.statusBadge(pr.status)}
        </div>
        {pr.status === 'generating' && (
          <div className="absolute right-3 bottom-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-medium text-amber-300 backdrop-blur">
            Генерация остановилась
          </div>
        )}
      </button>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-white">{pr.title}</h3>
          <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-xs text-zinc-300">
            {STYLE_LABEL[pr.style] ?? pr.style}
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-sm text-zinc-400">{pr.synopsis}</p>

        <div className="mt-3 flex items-center gap-3 text-xs text-zinc-500">
          <span className="flex items-center gap-1">
            {pr.kind === 'series' ? <Tv className="h-3.5 w-3.5" /> : <Film className="h-3.5 w-3.5" />}
            {pr.kind === 'series' ? `Сериал · ${pr.episodes?.length ?? 0} сер.` : 'Мультфильм'}
          </span>
          {pr.kind === 'series' && pr.episodes && pr.episodes.length > 0 && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {Math.round(pr.episodes.reduce((s, e) => s + e.duration_sec, 0) / 60)} мин
            </span>
          )}
        </div>

        {pr.kind === 'series' && (
          <button
            onClick={p.onToggle}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
          >
            Серии
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${p.open ? 'rotate-180' : ''}`} />
          </button>
        )}

        <div className="mt-3 flex gap-2">
          <button
            onClick={p.onWatch}
            disabled={!canWatch}
            title={canWatch ? 'Открыть просмотр' : 'Настоящая ИИ-генерация видео ещё не подключена'}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-violet-600 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-white/5 disabled:text-zinc-500"
          >
            <Eye className="h-3.5 w-3.5" />
            Просмотреть
          </button>
          <button
            onClick={p.onDelete}
            title="Удалить проект"
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400 transition-colors hover:border-red-500/40 hover:text-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Удалить
          </button>
        </div>

        {p.open && pr.kind === 'series' && (
          <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
            {(pr.episodes ?? []).map((e) => (
              <div key={e.id} className="flex items-center gap-2.5 rounded-lg bg-white/[0.04] px-3 py-2">
                <span className="shrink-0 text-xs font-semibold text-violet-400">Э{e.number}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-white">{e.title}</p>
                  {e.status === 'generating' ? (
                    <p className="flex items-center gap-1 text-xs text-amber-300">
                      Генерация остановилась
                    </p>
                  ) : (
                    <p className="text-xs text-zinc-500">
                      {Math.floor(e.duration_sec / 60)}:{String(e.duration_sec % 60).padStart(2, '0')}
                    </p>
                  )}
                </div>
                {e.status === 'ready' && (
                  <span className="shrink-0 text-emerald-400">
                    <Play className="h-3.5 w-3.5" />
                  </span>
                )}
                <button
                  onClick={() => p.onDeleteEpisode(e.id)}
                  className="shrink-0 text-zinc-500 transition-colors hover:text-red-400"
                  title="Удалить серию"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}

            {p.addingFor === pr.id ? (
              <div className="flex flex-col gap-2 rounded-lg border border-violet-500/30 bg-violet-500/[0.06] p-3">
                <input
                  value={p.epTitle}
                  onChange={(e) => p.setEpTitle(e.target.value)}
                  placeholder="Название серии"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-500/60"
                />
                <textarea
                  value={p.epSynopsis}
                  onChange={(e) => p.setEpSynopsis(e.target.value)}
                  placeholder="Что происходит в серии?"
                  rows={2}
                  className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-violet-500/60"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => p.setAddingFor(null)}
                    className="flex-1 rounded-lg border border-white/15 py-2 text-xs font-medium text-zinc-300 hover:bg-white/5"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={p.onAddEpisode}
                    disabled={!p.epTitle.trim()}
                    className="flex-1 rounded-lg bg-violet-600 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                  >
                    Добавить
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => p.setAddingFor(pr.id)}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-violet-600/20 py-2 text-xs font-medium text-violet-300 transition-colors hover:bg-violet-600/30"
              >
                <Plus className="h-3.5 w-3.5" />
                Добавить серию
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
