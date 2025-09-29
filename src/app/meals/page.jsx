import React, { Suspense } from "react";
import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import getMeals from "../../lib/get-meals";

async function Meals() {
  const meals = await getMeals();
  return <MealsGrid meals={meals} />;
}

export default async function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h2>
          Delicious meals, created
          <span className={classes.highlight}> by you</span>
        </h2>
        <p>
          Choose your favorite recipe and cook it yourself. It is{" "}
          <span className={classes.highlight}>Super easy</span> and fun!
        </p>
        <p className={classes.cta}>
          <Link href="/meals/share">Share Your Favorite Recipe</Link>
        </p>
      </header>
      <main>
        <Suspense fallback={"Loading ..."}>
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
