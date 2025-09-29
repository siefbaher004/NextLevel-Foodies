// src\lib\actions\share-form-submit.action.js
"use server";

import { redirect } from "next/navigation";
import addMeal from "../add-meal";
import { revalidatePath } from "next/cache";
function isInvalidText(text) {
  return !text || text.trim() === "";
}

export async function shareFormSubmit(prevState, formData) {
  const meal = {
    title: formData.get("title"),
    image: formData.get("image"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    creator: formData.get("name"),
    creator_email: formData.get("email"),
  };

  if (
    isInvalidText(meal.title) ||
    isInvalidText(meal.creator) ||
    isInvalidText(meal.creator_email) ||
    isInvalidText(meal.instructions) ||
    isInvalidText(meal.summary) ||
    !meal.creator_email.includes("@") ||
    !meal.image ||
    meal.image.size === 0
  ) {
    return { message: "Invalid Input" };
  }
  await addMeal(meal);
  revalidatePath("/meals")
  redirect("/meals");
}
