import { GoogleGenAI } from "@google/genai";
import { UserProfile } from "../types";

const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is missing");
  return new GoogleGenAI({ apiKey });
};

export const generateMealPlan = async (profile: UserProfile, specificNeeds: string) => {
  const ai = getAI();
  const prompt = `
    As a professional nutritionist specializing in student health, generate a personalized meal plan.
    
    User Profile:
    - Goals: ${profile.goals}
    - Medical Conditions: ${profile.medicalConditions}
    - Fitness Routines: ${profile.fitnessRoutines}
    - Food Preferences: ${profile.foodPreferences}
    - Dietary Restrictions: ${profile.dietaryRestrictions}
    - Budget: ${profile.budget}
    
    Specific Needs/Context: ${specificNeeds}
    
    Requirements:
    1. Focus on practical, budget-friendly meals for a student.
    2. Consider cultural food habits if mentioned.
    3. Provide a clear structure (Breakfast, Lunch, Dinner, Snacks).
    4. Include a brief explanation of why this plan fits their goals.
    5. Use Markdown for formatting.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};

export const generateWorkoutPlan = async (profile: UserProfile, specificNeeds: string) => {
  const ai = getAI();
  const prompt = `
    As a professional fitness coach, generate a personalized workout routine.
    
    User Profile:
    - Goals: ${profile.goals}
    - Medical Conditions: ${profile.medicalConditions}
    - Fitness Routines: ${profile.fitnessRoutines}
    - Budget: ${profile.budget} (Consider if they can afford a gym or need home workouts)
    
    Specific Needs/Context: ${specificNeeds}
    
    Requirements:
    1. Focus on effective exercises that can be done with limited resources (dorm room, campus gym, etc.).
    2. Ensure it's safe given their medical conditions: ${profile.medicalConditions}.
    3. Provide a weekly schedule.
    4. Include tips for consistency.
    5. Use Markdown for formatting.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};

export const analyzeFoodImage = async (base64Image: string) => {
  const ai = getAI();
  const prompt = "Analyze this food image. Estimate the calories, macronutrients (protein, carbs, fats), and provide a brief health assessment. Is it suitable for a student on a budget? Suggest a healthier alternative if applicable.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { text: prompt },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(",")[1],
          },
        },
      ],
    },
  });

  return response.text;
};
