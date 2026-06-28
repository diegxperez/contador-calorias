export type Category = "Comida" | "Ejercicio";

export interface Activity {
  id: string;
  category: Category;
  name: string;
  calorie: number;
}

export type DraftActivity = Omit<Activity, "id">;
