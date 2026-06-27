import { SectionHeader } from "./SectionHeader";
import { SummaryCard } from "./ui/SummaryCard";

export const CalorieSummary = () => {
  return (
    <section
      aria-labelledby="summary-heading"
      className="w-full bg-slate-900 py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Resumen Diario"
          subTitle="Balance actual de calorias"
          align="center"
          textWhite={true}
        />

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3">
          <SummaryCard detail="Consumido" amount={300} variant="blue" />
          <SummaryCard detail="Quemados" amount={300} variant="rose" />
          <SummaryCard detail="Restante" amount={300} variant="emerald" />
        </div>
      </div>
    </section>
  );
};
