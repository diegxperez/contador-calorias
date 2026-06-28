export type Category = "Comida" | "Ejercicio";

export interface Activity {
  id: string;
  category: Category;
  name: string;
  calories: number;
}

export type DraftActivity = Omit<Activity, "id">;
