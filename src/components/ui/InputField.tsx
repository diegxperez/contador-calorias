interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  icon?: React.ReactNode;
}

export const InputField = ({
  label,
  id,
  icon,
  type = "text",
  ...props
}: InputFieldProps) => {
  return (
    <div className="flex flex-col gap-2">
      {/* Label conectado con el input */}
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          onWheel={(e) => {
            if (type === "number") {
              e.currentTarget.blur();
            }
          }}
          className={`w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-slate-700 placeholder-slate-400 transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:outline-none ${icon ? "pl-12" : ""} ${type === "number" ? "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" : ""}`}
          {...props}
        />

        {/* Si se proporciona un ícono, lo renderizamos centrado a la izquierda */}
        {icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
};
