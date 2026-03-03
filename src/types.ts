export interface UserProfile {
  goals: string;
  medicalConditions: string;
  fitnessRoutines: string;
  foodPreferences: string;
  dietaryRestrictions: string;
  budget: string;
}

export interface MealPlan {
  plan: string;
  timestamp: string;
}

export interface WorkoutPlan {
  plan: string;
  timestamp: string;
}

export interface FoodAnalysis {
  analysis: string;
  imageUrl: string;
}
