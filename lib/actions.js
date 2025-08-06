// server action functions
"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { insertMeal } from "@/lib/meals.js";

function isValidText(text) {
  return text && text.trim() !== "";
}

function isValidEmail(email) {
  // email shouldn't be empty
  return email.includes("@") && email.split("@")[0] && email.split("@").pop();
}

function isValidImage(image) {
  return (
    image.size !== 0 &&
    (image.type === "image/jpeg" || image.type === "image/png")
  );
}

export async function shareMeal(prevState, formData) {
  console.log("ShareMealPage - shareMeal - submitting the form...");
  // the following code seralizes some NEXT.js form action properties; don't use it
  // const meal = Object.fromEntries(formData.entries());
  const meal = {
    name: formData.get("name"),
    email: formData.get("email"),
    title: formData.get("title"),
    summary: formData.get("summary"),
    instructions: formData.get("instructions"),
    image: formData.get("image"),
  };

  // validate the form inputs
  const errors = {};
  for (let input in meal) {
    if (input === "image") {
      continue;
    }
    if (!isValidText(meal[input])) {
      errors[input] = `${input} cannot be empty.`;
    }
  }
  if (!errors.email && !isValidEmail(meal.email)) {
    // check the correct email format
    errors.email = `The email is not in correct format. Please provide a valid email address.`;
  }
  if (!isValidImage(meal.image)) {
    errors.image = `image is either empty or not in the correct format`;
  }

  if (Object.keys(errors).length > 0) {
    console.log(
      "ShareMealPage - shareMeal - form submission failed due to incorrect inputs"
    );
    console.log(errors);
    // throw new Error("submission failed due to incorrect inputs");
    return { attempt: ++prevState.attempt, input: meal, errors };
  }

  await insertMeal(meal);

  // redirect to the meals page
  // ***** before redirecting, invalidate the cache in production mode *****
  revalidatePath("/meals", "page");
  // type: page -> only the page, layout -> the current page and all child pages
  redirect("/meals");
}
