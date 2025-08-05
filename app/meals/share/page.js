/**
 * ======================== Server Action Functions ========================
 * -> functions exlusively executed in the server
 * -> declared by adding the directive `"use server";` at the top of the function
 * -> the function should be async.
 * -> attach the function to the `action` prop of `<form>` element as the event
 *    handler function
 * -> the function then would receive a FormData object containing the submitted
 *    form data as an input parameter.
 */

import ImagePicker from "@/components/image-picker/ImagePicker";
import MealShareSubmit from "@/components/meals/MealShareSubmit";

import { shareMeal } from "@/lib/actions.js";

import classes from "./page.module.css";

export default function ShareMealPage() {
  // // a server action
  // async function shareMeal(formData) {
  //   "use server";

  //   console.log("ShareMealPage - shareMeal - submitting the form...");

  //   const meal = Object.fromEntries(formData.entries());
  //   console.log(meal);
  // }

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        <form className={classes.form} action={shareMeal}>
          <div className={classes.row}>
            <p>
              <label htmlFor="name">Your name</label>
              <input type="text" id="name" name="name" required />
            </p>
            <p>
              <label htmlFor="email">Your email</label>
              <input type="email" id="email" name="email" required />
            </p>
          </div>
          <p>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" required />
          </p>
          <p>
            <label htmlFor="summary">Short Summary</label>
            <input type="text" id="summary" name="summary" required />
          </p>
          <p>
            <label htmlFor="instructions">Instructions</label>
            <textarea
              id="instructions"
              name="instructions"
              rows="10"
              required
            ></textarea>
          </p>
          <ImagePicker label="Image" name="image" />
          <p className={classes.actions}>
            <MealShareSubmit />
          </p>
        </form>
      </main>
    </>
  );
}
