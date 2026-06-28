import {
  useEffect,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import type { Activity, DraftActivity } from "../interfaces/activity.interface";

const initialState: DraftActivity = {
  category: "Comida",
  calories: 0,
  name: "",
};

export const useActivities = () => {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const savedActivities = localStorage.getItem("activities");
    return savedActivities ? JSON.parse(savedActivities) : [];
  });
  const [formState, setFormState] = useState<DraftActivity>(initialState);
  const [activeId, setActiveId] = useState<Activity["id"] | null>(null);

  useEffect(() => {
    localStorage.setItem("activities", JSON.stringify(activities));
  }, [activities]);

  const caloriesConsumed = useMemo(() => {
    return activities.reduce(
      (acc, activity) =>
        activity.category === "Comida" ? acc + activity.calories : acc,
      0,
    );
  }, [activities]);

  const caloriesBurned = useMemo(() => {
    return activities.reduce(
      (acc, activity) =>
        activity.category === "Ejercicio" ? acc + activity.calories : acc,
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

    if (formState.name.trim() === "" || formState.calories <= 0) {
      alert("Por favor llena todos los campos correctamente.");
      return;
    }

    if (activeId) {
      const updatedActivities = activities.map((activity) =>
        activity.id === activeId ? { ...activity, ...formState } : activity,
      );
      setActivities(updatedActivities);
      setActiveId(null);
      setFormState(initialState);
      return;
    }

    setActivities((prev) => [
      ...prev,
      { id: crypto.randomUUID(), ...formState },
    ]);
    setActiveId(null);
    setFormState(initialState);
  };

  const handleDeleteActivity = (id: Activity["id"]) => {
    setActivities((prev) => prev.filter((activity) => activity.id !== id));
  };

  const handleEditActivity = (id: Activity["id"]) => {
    const activityToEdit = activities.find((activity) => activity.id === id);
    if (!activityToEdit) return;

    const { id: _, ...draft } = activityToEdit;
    setActiveId(id);
    setFormState(draft);
  };

  const handleReset = () => {
    setActivities([]);
  };

  return {
    // States
    activities,
    formState,
    // computed
    caloriesConsumed,
    caloriesBurned,
    calorieBalance,
    // methods
    handleSubmit,
    handleChange,
    handleReset,
    handleEditActivity,
    handleDeleteActivity,
  };
};
