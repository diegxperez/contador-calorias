import type { ChangeEvent, FormEvent } from "react";
import type { DraftActivity } from "../interfaces/activity.interface";
import { InputField } from "./ui/InputField";
import { SelectField } from "./ui/SelectField";

interface Props {
  formState: DraftActivity;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const categoryOptions = [
  { value: "Comida", label: "Comida" },
  { value: "Ejercicio", label: "Ejercicio" },
];

export const ActivityForm = ({ formState, onChange, onSubmit }: Props) => {
  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* Categoría */}
      <SelectField
        id="category"
        label="Categoria"
        options={categoryOptions}
        value={formState.category}
        onChange={onChange}
      />

      {/* Actividad */}
      <InputField
        id="name"
        label="Actividad"
        placeholder="Ej. Manzana, Correr 30 min..."
        value={formState.name}
        onChange={onChange}
      />

      {/* Calorías */}
      <div className="md:col-span-2">
        <InputField
          id="calorie"
          type="number"
          label="Calorias"
          value={formState.calorie === 0 ? "" : formState.calorie}
          placeholder="0"
          onChange={onChange}
          icon={
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          }
        />
      </div>

      {/* Submit Button */}
      <div className="mt-2 md:col-span-2">
        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all duration-200 hover:bg-blue-700 hover:shadow-blue-500/40 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.98]"
        >
          Guardar Registro
        </button>
      </div>
    </form>
  );
};
