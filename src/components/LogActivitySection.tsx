import { ActivityForm } from "./ActivityForm";
import { SectionHeader } from "./SectionHeader";

export const LogActivitySection = () => {
  return (
    <section
      aria-labelledby="form-heading"
      className="px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-5xl rounded-3xl border border-slate-200/60 bg-white/80 p-6 shadow-xl shadow-slate-200/40 backdrop-blur-sm sm:p-10">
        <SectionHeader
          title="Registrar Actividad"
          subTitle="Añade tus comidas y ejercicios del día para llevar un control"
        />
        <ActivityForm />
      </div>
    </section>
  );
};
