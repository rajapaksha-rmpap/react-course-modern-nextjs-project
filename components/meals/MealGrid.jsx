import MealItem from "./MealItem";

import classes from "./MealGrid.module.css";

export default function MealGrid({ meals }) {
  return (
    <ul classes={classes.meals}>
      {meals?.map((meal) => (
        <li key={meal.id}>
          <MealItem {...meal} />
        </li>
      ))}
    </ul>
  );
}
