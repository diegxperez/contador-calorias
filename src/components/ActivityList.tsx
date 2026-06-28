import { useMemo } from "react";
import { ActivityItem } from "./ActivityItem";
import { SectionHeader } from "./SectionHeader";
import type { Activity } from "../interfaces/activity.interface";

interface Props {
  activities: Activity[];
  onEditActivity: (id: Activity["id"]) => void;
  onDeleteActivity: (id: Activity["id"]) => void;
}

export const ActivityList = ({
  activities,
  onEditActivity,
  onDeleteActivity,
}: Props) => {
  const reversedActivities = useMemo(
    () => [...activities].reverse(),
    [activities],
  );

  return (
    <section
      aria-labelledby="activities-heading"
      className="px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <SectionHeader
          title={
            activities.length <= 0
              ? "Aun no hay actividades..."
              : "Actividades Registradas"
          }
          subTitle="Gestiona tus registros del dia"
        />

        {/* Activity List */}
        <div className="flex flex-col gap-6 pt-2">
          {/* Activity Item — Comida */}
          {reversedActivities.map((item) => (
            <ActivityItem
              key={item.id}
              activity={item}
              onEditActivity={onEditActivity}
              onDeleteActivity={onDeleteActivity}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
