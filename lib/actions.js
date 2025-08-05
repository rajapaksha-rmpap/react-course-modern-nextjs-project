// server action functions
"use server";

import { insertMeal } from "@/lib/meals.js";

export async function shareMeal(formData) {
  console.log("ShareMealPage - shareMeal - submitting the form...");
  const meal = Object.fromEntries(formData.entries());

  await insertMeal(meal);
}
