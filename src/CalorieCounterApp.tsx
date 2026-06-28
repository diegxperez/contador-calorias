import { CustomHeader } from "./components/CustomHeader";
import { LogActivitySection } from "./components/LogActivitySection";
import { CalorieSummary } from "./components/CalorieSummary";
import { ActivityList } from "./components/ActivityList";
import { useActivities } from "./hooks/useActivities";

export const CalorieCounterApp = () => {
  const {
    activities,
    formState,
    caloriesConsumed,
    calorieBalance,
    caloriesBurned,
    handleChange,
    handleDeleteActivity,
    handleEditActivity,
    handleReset,
    handleSubmit,
  } = useActivities();

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <CustomHeader onReset={handleReset} />
      <main>
        <LogActivitySection
          onSubmit={handleSubmit}
          onChange={handleChange}
          formState={formState}
        />
        <CalorieSummary
          caloriesConsumed={caloriesConsumed}
          caloriesBurned={caloriesBurned}
          calorieBalance={calorieBalance}
        />
        <ActivityList
          activities={activities}
          onEditActivity={handleEditActivity}
          onDeleteActivity={handleDeleteActivity}
        />
      </main>
    </div>
  );
};
