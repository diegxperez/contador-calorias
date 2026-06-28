import type { Activity } from "../interfaces/activity.interface";

interface Props {
  activity: Activity;
  onEditActivity: (id: Activity["id"]) => void;
  onDeleteActivity: (id: Activity["id"]) => void;
}

const categoryStyles = {
  Comida: {
    badge: "border-amber-200 bg-amber-100 text-amber-800",
    bar: "bg-amber-400",
  },
  Ejercicio: {
    badge: "border-emerald-200 bg-emerald-100 text-emerald-800",
    bar: "bg-emerald-400",
  },
};

export const ActivityItem = ({
  activity,
  onEditActivity,
  onDeleteActivity,
}: Props) => {
  const { id, name, calories, category } = activity;
  const styles = categoryStyles[category];

  return (
    <article className="group relative rounded-2xl border border-slate-200/60 bg-white/80 shadow-md shadow-slate-200/30 backdrop-blur-sm transition-all duration-200 hover:shadow-lg hover:shadow-slate-200/40">
      {/* Floating Category Badge */}
      <div
        className={`absolute -top-3 left-6 rounded-full border px-3 py-1 text-[10px] font-bold tracking-widest uppercase shadow-sm ${styles.badge}`}
      >
        {category}
      </div>

      {/* Category Indicator — left accent bar */}
      <div
        className={`absolute inset-y-0 left-0 w-1.5 rounded-l-2xl ${styles.bar}`}
        aria-hidden="true"
      />

      <div className="flex items-center justify-between gap-4 pt-6 pr-5 pb-5 pl-8">
        {/* Left: Info */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold text-slate-800">{name}</h3>
          <p className="mt-0.5 text-sm text-slate-500">
            <span className="font-semibold text-slate-700 tabular-nums">
              {calories}
            </span>{" "}
            kcal
          </p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEditActivity(id)}
            type="button"
            aria-label="Editar registro de Manzana"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-100 px-3 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-blue-50 hover:text-blue-600 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none active:scale-95"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <span className="hidden sm:inline">Editar</span>
          </button>
          <button
            type="button"
            onClick={() => onDeleteActivity(id)}
            aria-label="Eliminar registro de Manzana"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-100 px-3 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none active:scale-95"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            <span className="hidden sm:inline">Eliminar</span>
          </button>
        </div>
      </div>
    </article>
  );
};
