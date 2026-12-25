import { useApp } from '../lib/AppContext';
import { CheckCircle2 } from 'lucide-react';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2">
      <div className="flex items-start gap-3 rounded-xl border border-violet-500/30 bg-[#1d1233]/95 px-4 py-3 shadow-2xl shadow-violet-900/40 backdrop-blur">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
        <p className="text-sm leading-snug text-zinc-100">{toast}</p>
      </div>
    </div>
  );
}
