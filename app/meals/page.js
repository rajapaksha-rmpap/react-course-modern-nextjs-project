import { Suspense } from "react";
import Link from "next/link";

import MealGrid from "@/components/meals/MealGrid.jsx";
import LoadingPage from "../loading";

import { getMeals } from "@/lib/meals";

import classes from "./page.module.css";

// page metadata
export const metadata = {
  title: "Next Foodies - explore meals",
  description: "Explore delicious meals shared my our loving community",
};

// server-side component functions can be async
async function Meals() {
  const meals = await getMeals();
  return <MealGrid meals={meals} />;
}

export default function MealsPage() {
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
        <Suspense fallback={<LoadingPage />}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
