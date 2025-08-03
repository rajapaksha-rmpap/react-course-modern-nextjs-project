import Link from "next/link";

import MealGrid from "@/components/meals/MealGrid.jsx";

import { getMeals } from "@/lib/meals";

import classes from "./page.module.css";

// server-side component functions can be async
export default async function MealsPage() {
  const meals = await getMeals();

  return (
    <>
      <header className={classes.header}>
        <h1>Explore Meals</h1>
        <p>Choose a recipe you want to cook today.</p>
        <p className={classes.cta}>
          <Link href="/meals/share">Share your favorite recipe with us</Link>
        </p>
      </header>
      <main className={classes.main}>
        <MealGrid meals={meals} />
      </main>
    </>
  );
}
