import { SectionHeader } from "./SectionHeader";
import { SummaryCard } from "./ui/SummaryCard";

interface Props {
  caloriesConsumed: number;
  caloriesBurned: number;
  calorieBalance: number;
}

export const CalorieSummary = ({
  caloriesConsumed,
  caloriesBurned,
  calorieBalance,
}: Props) => {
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
          <SummaryCard
            detail="Consumido"
            amount={caloriesConsumed}
            variant="blue"
          />
          <SummaryCard
            detail="Quemados"
            amount={caloriesBurned}
            variant="rose"
          />
          <SummaryCard
            detail="Restante"
            amount={calorieBalance}
            variant="emerald"
          />
        </div>
      </div>
    </section>
  );
};
