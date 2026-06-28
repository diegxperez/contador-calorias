import { CustomHeader } from "./components/CustomHeader";
import { LogActivitySection } from "./components/LogActivitySection";
import { CalorieSummary } from "./components/CalorieSummary";
import { ActivityList } from "./components/ActivityList";
import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import type { Activity, DraftActivity } from "./interfaces/activity.interface";

const initialState: DraftActivity = {
  category: "Comida",
  calorie: 0,
  name: "",
};

export const CalorieCounterApp = () => {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const savedActivities = localStorage.getItem("activities");
    return savedActivities ? JSON.parse(savedActivities) : [];
  });
  const [formState, setFormState] = useState<DraftActivity>(initialState);

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(activities));
  }, [activities]);

  const caloriesConsumed = useMemo(() => {
    return activities.reduce(
      (acc, activity) =>
        activity.category === "Comida" ? acc + activity.calorie : acc,
      0,
    );
  }, [activities]);

  const caloriesBurned = useMemo(() => {
    return activities.reduce(
      (acc, activity) =>
        activity.category === "Ejercicio" ? acc + activity.calorie : acc,
      0,
    );
  }, [activities]);

  const calorieBalance = useMemo(() => {
    return caloriesConsumed - caloriesBurned;
  }, [caloriesBurned, caloriesConsumed]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value, type } = e.target;

    setFormState((prev) => ({
      ...prev,
      [id]: type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formState.name.trim() === "" || formState.calorie <= 0) {
      alert("Por favor llena todos los campos correctamente.");
      return;
    }
    setActivities((prev) => [
      ...prev,
      { id: crypto.randomUUID(), ...formState },
    ]);
    setFormState(initialState);
  };

  const handleReset = () => {
    setActivities([]);
  };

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
        <ActivityList activities={activities} />
      </main>
    </div>
  );
};
