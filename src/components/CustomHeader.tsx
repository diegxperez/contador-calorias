interface Props {
  onReset: () => void;
}

export const CustomHeader = ({ onReset }: Props) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo + Title */}
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-500/30"
            aria-hidden="true"
          >
            CC
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Contador de <span className="text-blue-600">Calorías</span>
          </h1>
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          type="button"
          aria-label="Borrar todos los datos registrados"
          className="flex items-center gap-2 rounded-xl bg-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose-500/20 transition-all duration-200 hover:bg-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-95"
        >
          {/* Trash Icon */}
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
          Borrar Datos
        </button>
      </div>
    </header>
  );
};
