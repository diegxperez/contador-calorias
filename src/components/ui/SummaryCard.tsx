interface Props {
  detail: string;
  amount: number;
  variant: "blue" | "rose" | "emerald";
}

const variantStyles = {
  blue: {
    wrapper: "hover:border-blue-400/30 hover:shadow-blue-500/10",
    badge: "bg-blue-500/15 text-blue-300",
  },
  rose: {
    wrapper: "hover:border-rose-400/30 hover:shadow-rose-500/10",
    badge: "bg-rose-500/15 text-rose-300",
  },
  emerald: {
    wrapper: "hover:border-emerald-400/30 hover:shadow-emerald-500/10",
    badge: "bg-emerald-500/15 text-emerald-300",
  },
};

export const SummaryCard = ({ detail, amount, variant }: Props) => {
  const styles = variantStyles[variant];

  return (
    <div
      className={`group flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl ${styles.wrapper}`}
    >
      <span
        className={`mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase ${styles.badge}`}
      >
        {detail}
      </span>
      <p className="text-5xl font-black tracking-tighter text-white tabular-nums">
        {amount}
      </p>
      <span className="mt-1 text-sm font-medium text-slate-400">kcal</span>
    </div>
  );
};
