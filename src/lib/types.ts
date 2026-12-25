import { createContext, useContext } from 'react';

export type Episode = {
  id: string;
  number: number;
  title: string;
  synopsis: string;
  status: 'draft' | 'generating' | 'ready';
  duration_sec: number;
};

export type Character = {
  id: string;
  name: string;
  role: string;
  description: string;
  appearance: string;
  voice_id: string;
  image_url: string | null;
  project_id: string | null;
};

export type Project = {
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
  episodes?: Episode[];
  characters?: Character[];
};

export type SessionUser = { id: string; email: string };

export type PlanState = {
  plan: string;
  credits: number;
  total: number;
};

export type AppContextType = {
  page: string;
  navigate: (page: string) => void;
  user: SessionUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<string | null>;
  signOut: () => void;
  projects: Project[];
  projectsLoading: boolean;
  refreshProjects: () => Promise<void>;
  createProject: (p: {
    title: string;
    kind: 'cartoon' | 'series';
    synopsis: string;
    style: string;
  }) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addEpisode: (projectId: string, title: string, synopsis: string) => Promise<void>;
  deleteEpisode: (id: string) => Promise<void>;
  characters: Character[];
  createCharacter: (c: {
    name: string;
    role: string;
    description: string;
    appearance: string;
    voice_id: string;
  }) => Promise<void>;
  deleteCharacter: (id: string) => Promise<void>;
  plan: PlanState;
  subscribe: (planId: string) => Promise<void>;
  toast: string | null;
  showToast: (msg: string) => void;
};

export const AppContext = createContext<AppContextType | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
