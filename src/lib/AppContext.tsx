import { useEffect, useState, useCallback, useRef, ReactNode } from 'react';
import { useContext } from 'react';
import { supabase } from './supabase';
import {
  AppContext,
  Project,
  Character,
  SessionUser,
  Episode,
  PlanState,
} from './types';

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

const PLAN_LIMITS: Record<string, number> = {
  free: 60,
  creator: 1500,
  studio: 6000,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [page, setPage] = useState(() => window.location.hash.replace('#', '') || 'home');

  const navigate = useCallback((p: string) => {
    setPage(p);
    window.location.hash = p;
    window.scrollTo({ top: 0 });
  }, []);

  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [plan, setPlan] = useState<PlanState>({ plan: 'free', credits: 60, total: 60 });
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3500);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      setUser(u ? { id: u.id, email: u.email ?? '' } : null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user;
      setUser(u ? { id: u.id, email: u.email ?? '' } : null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const refreshProjects = useCallback(async () => {
    setProjectsLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('*, episodes(*)')
      .order('created_at', { ascending: false });

    if (!error && data) {
      const rows = data as unknown as {
        id: string;
        title: string;
        kind: 'cartoon' | 'series';
        synopsis: string;
        style: string;
        language: string;
        status: 'draft' | 'generating' | 'ready';
        progress: number;
        poster_url: string | null;
        video_url: string | null;
        created_at: string;
        episodes: {
          id: string;
          number: number;
          title: string;
          synopsis: string;
          status: 'draft' | 'generating' | 'ready';
          duration_sec: number;
        }[];
      }[];
      setProjects(
        rows.map((r) => ({
          ...r,
          episodes: (r.episodes ?? []).sort((a, b) => a.number - b.number),
        }))
      );
    } else if (error) {
      showToast('Не удалось загрузить проекты: ' + error.message);
    }
    setProjectsLoading(false);

    const { data: chars } = await supabase
      .from('characters')
      .select('*')
      .order('created_at', { ascending: false });
    if (chars) setCharacters(chars as unknown as Character[]);
  }, [showToast]);

  useEffect(() => {
    if (user) {
      refreshProjects();
    } else {
      setProjects([]);
      setCharacters([]);
    }
  }, [user, refreshProjects]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error ? error.message : null;
    },
    []
  );

  const signUp = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    return error ? error.message : null;
  }, []);

  const signOut = useCallback(() => {
    supabase.auth.signOut();
  }, []);

  const createProject = useCallback(
    async (p: { title: string; kind: 'cartoon' | 'series'; synopsis: string; style: string }) => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const { data, error } = await supabase
        .from('projects')
        .insert({ title: p.title, kind: p.kind, synopsis: p.synopsis, style: p.style, status: 'draft', progress: 0 })
        .select()
        .maybeSingle();

      if (error || !data) {
        showToast('Ошибка создания проекта: ' + (error?.message ?? ''));
        return;
      }

      const newProject: Project = { ...data, episodes: [], characters: [] };
      setProjects((prev) => [newProject, ...prev]);
      showToast(
        'Проект сохранён в библиотеке как черновик. Настоящая ИИ-генерация видео ещё не подключена, поэтому ролик появится после интеграции сервиса.'
      );
    },
    [showToast]
  );

  const deleteProject = useCallback(
    async (id: string) => {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) {
        showToast('Не удалось удалить проект: ' + error.message);
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast('Проект удалён.');
    },
    [showToast]
  );

  const addEpisode = useCallback(
    async (projectId: string, title: string, synopsis: string) => {
      const project = projects.find((p) => p.id === projectId);
      const nextNumber = (project?.episodes?.length ?? 0) + 1;
      const { data, error } = await supabase
        .from('episodes')
        .insert({ project_id: projectId, number: nextNumber, title, synopsis, status: 'draft' })
        .select()
        .maybeSingle();

      if (error || !data) {
        showToast('Не удалось добавить серию: ' + error?.message);
        return;
      }

      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? { ...p, episodes: [...(p.episodes ?? []), data as Episode] }
            : p
        )
      );
      showToast('Серия добавлена как черновик — генерация видео пока не подключена.');
    },
    [projects, showToast]
  );

  const deleteEpisode = useCallback(
    async (id: string) => {
      const { error } = await supabase.from('episodes').delete().eq('id', id);
      if (error) {
        showToast('Не удалось удалить серию: ' + error.message);
        return;
      }
      setProjects((prev) =>
        prev.map((p) => ({ ...p, episodes: (p.episodes ?? []).filter((e) => e.id !== id) }))
      );
      showToast('Серия удалена.');
    },
    [showToast]
  );

  const createCharacter = useCallback(
    async (c: { name: string; role: string; description: string; appearance: string; voice_id: string }) => {
      const { data, error } = await supabase
        .from('characters')
        .insert(c)
        .select()
        .maybeSingle();

      if (error || !data) {
        showToast('Не удалось создать персонажа: ' + error?.message);
        return;
      }
      setCharacters((prev) => [data as unknown as Character, ...prev]);
      showToast(`Персонаж «${c.name}» создан!`);
    },
    [showToast]
  );

  const deleteCharacter = useCallback(
    async (id: string) => {
      const { error } = await supabase.from('characters').delete().eq('id', id);
      if (error) {
        showToast('Не удалось удалить персонажа: ' + error.message);
        return;
      }
      setCharacters((prev) => prev.filter((c) => c.id !== id));
      showToast('Персонаж удалён.');
    },
    [showToast]
  );

  const subscribe = useCallback(
    async (planId: string) => {
      const total = PLAN_LIMITS[planId] ?? 60;
      setPlan({ plan: planId, credits: total, total });
      showToast('Подписка активирована — добро пожаловать!');
    },
    [showToast]
  );

  const value = {
    page,
    navigate,
    user,
    loading,
    signIn,
    signUp,
    signOut,
    projects,
    projectsLoading,
    refreshProjects,
    createProject,
    deleteProject,
    addEpisode,
    deleteEpisode,
    characters,
    createCharacter,
    deleteCharacter,
    plan,
    subscribe,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
