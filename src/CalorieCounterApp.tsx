import { CustomHeader } from "./components/CustomHeader";
import { LogActivitySection } from "./components/LogActivitySection";
import { CalorieSummary } from "./components/CalorieSummary";
import { ActivityList } from "./components/ActivityList";

export const CalorieCounterApp = () => {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 selection:bg-blue-200 selection:text-blue-900">
      <CustomHeader />
      <main>
        <LogActivitySection />
        <CalorieSummary />
        <ActivityList />
      </main>
    </div>
  );
};
