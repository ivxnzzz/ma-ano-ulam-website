export interface Recipe {
  id: string;
  name: string;
  tagalog: string;
  description: string;
  image: string;
  category: string;
  time: string;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  instructions: string[];
}

export const recipes: Recipe[] = [];
