import { ActivityItem } from "./ActivityItem";
import { SectionHeader } from "./SectionHeader";

export const ActivityList = () => {
  return (
    <section
      aria-labelledby="activities-heading"
      className="px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <SectionHeader
          title="Actividades Registradas"
          subTitle="Gestiona tus registros del dia"
        />

        {/* Activity List */}
        <div className="flex flex-col gap-6 pt-2">
          {/* Activity Item — Comida */}
          <ActivityItem
            category="ejercicio"
            description="Planchas"
            calorie={400}
          />
          <ActivityItem
            category="ejercicio"
            description="Planchas"
            calorie={400}
          />
          <ActivityItem
            category="ejercicio"
            description="Planchas"
            calorie={400}
          />
        </div>
      </div>
    </section>
  );
};
