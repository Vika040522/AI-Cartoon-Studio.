import { CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../lib/AppContext';
import { PLANS } from '../lib/demo';

export function Pricing() {
  const { user, navigate, subscribe, showToast, plan } = useApp();

  const choose = async (planId: string) => {
    if (!user) {
      showToast("Сначала создайте аккаунт — это бесплатно.");
      navigate("/register");
      return;
    }
    if (planId === "creator") {
      window.location.href = "https://secure.wayforpay.com/payment/creator2";
      return;
    }
    if (planId === "studio") {
      window.location.href = "https://secure.wayforpay.com/payment/creator3";
      return;
    }
    await subscribe(planId);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
          <Sparkles className="h-3.5 w-3.5" />
          Подписки и тарифы
        </span>
        <h1 className="mt-5 text-4xl font-bold text-white">Выберите свой тариф</h1>
        <p className="mt-4 text-zinc-400">
          Платите только за генерацию. Отмена в любой момент, без скрытых платежей.
        </p>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-2xl border p-7 transition-all ${
              p.highlight
                ? 'border-violet-500/60 bg-gradient-to-b from-violet-600/15 to-white/[0.02] shadow-2xl shadow-violet-900/30'
                : 'border-white/10 bg-white/[0.03]'
            }`}
          >
            {p.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-violet-600/40">
                Популярный выбор
              </span>
            )}
            <h2 className="text-xl font-bold text-white">{p.name}</h2>
            <p className="mt-1 text-sm text-zinc-400">{p.credits}</p>
            <p className="mt-5">
              <span className="text-4xl font-bold text-white">
                {p.price === 0 ? 'Free' : `$${p.price.toFixed(2)}`}
              </span>
              <span className="text-sm text-zinc-500"> / {p.period}</span>
            </p>
            <ul className="mt-6 flex flex-1 flex-col gap-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => choose(p.id)}
              disabled={plan.plan === p.id}
              className={`mt-7 rounded-xl py-3 text-sm font-semibold transition-all disabled:cursor-default ${
                p.highlight
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30 hover:bg-violet-500'
                  : 'border border-white/15 text-white hover:bg-white/5'
              } ${plan.plan === p.id ? 'opacity-60' : ''}`}
            >
              {plan.plan === p.id ? 'Текущий тариф' : p.cta}
            </button>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-xs leading-relaxed text-zinc-500">
        Оплата производится безопасно через WayForPay картой любого банка, Apple Pay или Google Pay.</p>
    </div>
  );
}
