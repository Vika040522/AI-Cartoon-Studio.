
import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Tv,
  Users,
  Plus,
  Play,
  Pencil,
  Trash2,
  Save,
  Loader2,
  Clock,
  Sparkles,
  BookOpen,
  Mic,
} from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { GENRE_LABEL, STYLE_LABEL, VOICES } from '../lib/demo';

type Props = {
  projectId: string | null;
  navigate: (p: string) => void;
};

export function Series({ projectId, navigate }: Props) {
  const {
    projects,
    projectsLoading,
    characters,
    updateProject,
    updateCharacter,
    addEpisode,
    deleteEpisode,
    showToast,
  } = useApp();

  const project = projects.find((p) => p.id === projectId) ?? null;
  const projId = project?.id ?? null;
  const projSynopsis = project?.synopsis ?? '';
  const projWorldLore = project?.world_lore ?? '';

  const [synopsis, setSynopsis] = useState('');
  const [worldLore, setWorldLore] = useState('');
  const [savingLore, setSavingLore] = useState(false);
  const [activeSeason, setActiveSeason] = useState(1);
  const [extraSeasons, setExtraSeasons] = useState<number[]>([]);
  const [epTitle, setEpTitle] = useState('');
  const [epSynopsis, setEpSynopsis] = useState('');
  const [epContinuity, setEpContinuity] = useState('');
  const [addingEp, setAddingEp] = useState(false);

  useEffect(() => {
    if (!project && !projectsLoading) {
      navigate('library');
    }
  }, [project, projectsLoading, navigate]);

  useEffect(() => {
    if (!projId) return;
    setSynopsis(projSynopsis);
    setWorldLore(projWorldLore);
  }, [projId, projSynopsis, projWorldLore]);

  const episodes = useMemo(() => project?.episodes ?? [], [project]);

  const seasons = useMemo(() => {
    const nums = new Set<number>([1, ...extraSeasons]);
    for (const ep of episodes) {
      nums.add(ep.season_number ?? 1);
    }
    return Array.from(nums).sort((a, b) => a - b);
  }, [episodes, extraSeasons]);

  const seasonEpisodes = useMemo(
    () => episodes.filter((e) => (e.season_number ?? 1) === activeSeason),
    [episodes, activeSeason]
  );

  const seriesCharacters = useMemo(
    () => characters.filter((c) => c.project_id === projId),
    [characters, projId]
  );

  const unassignedCharacters = useMemo(
    () => characters.filter((c) => !c.project_id),
    [characters]
  );

  if (!project) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-violet-400" />
      </div>
    );
  }

  const handleSaveLore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!synopsis.trim()) return;
    setSavingLore(true);
    await updateProject(project.id, {
      synopsis: synopsis.trim(),
      world_lore: worldLore.trim(),
    });
    setSavingLore(false);
  };

  const handleAddSeason = () => {
    const nextSeason = Math.max(...seasons, 1) + 1;
    setExtraSeasons((prev) =>
      prev.includes(nextSeason) ? prev : [...prev, nextSeason]
    );
    setActiveSeason(nextSeason);
    showToast(`Открыт Сезон ${nextSeason}. Добавьте в него первую серию.`);
  };

  const handleAddEpisode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!epTitle.trim()) return;
    setAddingEp(true);
    await addEpisode(project.id, epTitle.trim(), epSynopsis.trim(), {
      season_number: activeSeason,
      continuity_summary: epContinuity.trim(),
    });
    setAddingEp(false);
    setEpTitle('');
    setEpSynopsis('');
    setEpContinuity('');
  };

  const prepareSequel = (
    prevTitle: string,
    prevNum: number,
    prevSummary: string,
    prevSyn: string
  ) => {
    const nextNum =
      seasonEpisodes.reduce((m, e) => Math.max(m, e.number), 0) + 1;

    setEpTitle(`Серия ${nextNum}: Продолжение`);
    setEpContinuity(
      `После событий С${activeSeason}·Э${prevNum} («${prevTitle}»): ${
        prevSummary || prevSyn
      }`
    );
    setEpSynopsis('');
    showToast(
      `Заготовка продолжения после серии ${prevNum} подставлена в форму.`
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <button
        onClick={() => navigate('library')}
        className="flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Назад в библиотеку
      </button>

      <div className="mt-6 grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:grid-cols-3">
        <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-violet-950/60 to-black">
          {project.poster_url ? (
            <img
              src={project.poster_url}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Tv className="h-12 w-12 text-violet-400/60" />
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs font-semibold text-violet-300">
                {project.kind === 'series' ? 'Сериал' : 'Фильм'}
              </span>

              {project.genre && (
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-200">
                  {GENRE_LABEL[project.genre] ?? project.genre}
                </span>
              )}

              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-zinc-300">
                {STYLE_LABEL[project.style] ?? project.style}
              </span>
            </div>

            <h1 className="mt-3 text-3xl font-bold text-white">
              {project.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {project.synopsis}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-zinc-400">
            <span>Сезонов: {seasons.length}</span>
            <span>·</span>
            <span>Серий: {episodes.length}</span>
            <span>·</span>
            <span>Персонажей: {seriesCharacters.length}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <form
            onSubmit={handleSaveLore}
            className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
          >
            <h2 className="flex items-center gap-2 font-semibold text-white">
              <BookOpen className="h-4 w-4 text-violet-400" />
              Мир сериала и общая история
            </h2>

            <textarea
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              rows={3}
              placeholder="Главный сюжет…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-violet-500/60"
            />

            <textarea
              value={worldLore}
              onChange={(e) => setWorldLore(e.target.value)}
              rows={4}
              placeholder="Лор мира, локации, связи персонажей…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus:border-violet-500/60"
            />

            <button
              type="submit"
              disabled={savingLore || !synopsis.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              {savingLore ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Save className="h-3.5 w-3.5" />
              )}
              Сохранить описание мира
            </button>
          </form>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-semibold text-white">
                <Users className="h-4 w-4 text-violet-400" />
                Персонажи ({seriesCharacters.length})
              </h2>

              <button
                onClick={() => navigate('characters')}
                className="text-xs font-medium text-violet-400 hover:text-violet-300"
              >
                + Создать
              </button>
            </div>

            {seriesCharacters.length === 0 ? (
              <p className="mt-3 text-xs text-zinc-400">
                Прикрепите персонажей ниже — их внешность и голос сохранятся во всех сериях.
              </p>
            ) : (
              <div className="mt-3 flex flex-col gap-2">
                {seriesCharacters.map((c) => {
                  const v = VOICES.find((x) => x.id === c.voice_id);

                  return (
                    <div
                      key={c.id}
                      className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2.5"
                    >
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-violet-900/40">
                        {c.image_url ? (
                          <img
                            src={c.image_url}
                            alt={c.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Users className="h-4 w-4 text-violet-400" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">
                          {c.name}
                        </p>
                        <p className="flex items-center gap-1 truncate text-xs text-zinc-400">
                          <Mic className="h-3 w-3 text-violet-400" />
                          {v ? v.name : c.voice_id} · {c.role}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          updateCharacter(c.id, { project_id: null })
                        }
                        className="text-xs text-zinc-500 hover:text-red-400"
                      >
                        Открепить
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {unassignedCharacters.length > 0 && (
              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="mb-2 text-xs text-zinc-400">
                  Добавить из библиотеки:
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {unassignedCharacters.map((c) => (
                    <button
                      key={c.id}
                      onClick={() =>
                        updateCharacter(c.id, { project_id: project.id })
                      }
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-300 hover:border-violet-500/40 hover:text-white"
                    >
                      + {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-3">
          <div className="flex flex-wrap items-center gap-2">
            {seasons.map((sNum) => (
              <button
                key={sNum}
                onClick={() => setActiveSeason(sNum)}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold ${
                  activeSeason === sNum
                    ? 'border-violet-500 bg-violet-600 text-white'
                    : 'border-white/10 bg-white/5 text-zinc-300 hover:text-white'
                }`}
              >
                Сезон {sNum}
              </button>
            ))}

            <button
              onClick={handleAddSeason}
              className="flex items-center gap-1 rounded-xl border border-dashed border-violet-500/40 px-3 py-2 text-xs font-medium text-violet-300 hover:bg-violet-500/10"
            >
              <Plus className="h-3.5 w-3.5" /> Новый сезон
            </button>
          </div>

          {seasonEpisodes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
              <Tv className="mx-auto h-9 w-9 text-zinc-600" />
              <p className="mt-3 text-sm text-zinc-400">
                В Сезоне {activeSeason} пока нет серий.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {seasonEpisodes.map((ep) => {
                const canWatch =
                  ep.status === 'ready' && Boolean(ep.video_url);

                return (
                  <div
                    key={ep.id}
                    className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-violet-400">
                          Сезон {activeSeason} · Серия {ep.number}
                        </span>
                        <h3 className="mt-0.5 text-base font-semibold text-white">
                          {ep.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        {ep.duration_sec > 0 && (
                          <span className="flex items-center gap-1 text-zinc-400">
                            <Clock className="h-3.5 w-3.5" />
                            {Math.floor(ep.duration_sec / 60)}:
                            {String(ep.duration_sec % 60).padStart(2, '0')}
                          </span>
                        )}

                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-zinc-300">
                          {ep.status === 'ready' ? 'Готова' : 'Черновик'}
                        </span>
                      </div>
                    </div>

                    {ep.synopsis && (
                      <p className="text-sm text-zinc-400">{ep.synopsis}</p>
                    )}

                    {ep.continuity_summary && (
                      <p className="rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-zinc-400">
                        Связь сюжета: {ep.continuity_summary}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() =>
                          navigate(`studio/${project.id}/${ep.id}`)
                        }
                        className="flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-200 hover:bg-violet-500/25"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Редактировать
                      </button>

                      <button
                        onClick={() =>
                          navigate(`watch/${project.id}/${ep.id}`)
                        }
                        disabled={!canWatch}
                        className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:bg-white/5 disabled:text-zinc-500"
                      >
                        <Play className="h-3.5 w-3.5" /> Смотреть
                      </button>

                      <button
                        onClick={() =>
                          prepareSequel(
                            ep.title,
                            ep.number,
                            ep.continuity_summary || '',
                            ep.synopsis ?? ''
                          )
                        }
                        className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-violet-500/40 hover:text-white"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                        Следующая на основе этой
                      </button>

                      <button
                        onClick={() => deleteEpisode(ep.id)}
                        className="ml-auto rounded-lg border border-white/10 p-1.5 text-zinc-500 hover:border-red-500/40 hover:text-red-400"
                        title="Удалить"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <form
            onSubmit={handleAddEpisode}
            className="flex flex-col gap-3 rounded-2xl border border-violet-500/30 bg-violet-500/[0.06] p-5"
          >
            <h3 className="font-semibold text-white">
              Добавить серию в Сезон {activeSeason}
            </h3>

            <input
              value={epTitle}
              onChange={(e) => setEpTitle(e.target.value)}
              placeholder="Название новой серии"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500/60"
            />

            <textarea
              value={epSynopsis}
              onChange={(e) => setEpSynopsis(e.target.value)}
              rows={3}
              placeholder="Сюжет серии: события, конфликты, финал…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none focus:border-violet-500/60"
            />

            <textarea
              value={epContinuity}
              onChange={(e) => setEpContinuity(e.target.value)}
              rows={2}
              placeholder="Связь с предыдущей серией (опционально)…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-zinc-200 outline-none focus:border-violet-500/60"
            />

            <button
              type="submit"
              disabled={addingEp || !epTitle.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              {addingEp ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
              Добавить серию в Сезон {activeSeason}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
