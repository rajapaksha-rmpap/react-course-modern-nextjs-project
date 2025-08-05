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

"use client";

// import { useFormState } from "react-dom"; // old version
import { useActionState } from "react";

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

  const [state, action] = useActionState(shareMeal, {
    attempt: 0,
    input: null,
    errors: null,
  });
  console.log("ShareMealPage - rendering...");

  return (
    <>
      <header className={classes.header}>
        <h1>
          Share your <span className={classes.highlight}>favorite meal</span>
        </h1>
        <p>Or any other meal you feel needs sharing!</p>
      </header>
      <main className={classes.main}>
        {state.errors && (
          <div className={classes.error}>
            <h2>Form Submission Failed</h2>
            <p>Check your inputs and try again</p>
          </div>
        )}
        <form className={classes.form} action={action}>
          <div className={classes.row}>
            <p>
              <label htmlFor="name">Your name</label>
              <input
                type="text"
                id="name"
                name="name"
                defaultValue={state.input?.name}
                required
              />
              {state.errors?.name && (
                <span className={classes["error-text"]}>
                  {state.errors.name}
                </span>
              )}
            </p>
            <p>
              <label htmlFor="email">Your email</label>
              <input
                type="email"
                id="email"
                name="email"
                defaultValue={state.input?.email}
                required
              />
              {state.errors?.email && (
                <span className={classes["error-text"]}>
                  {state.errors.email}
                </span>
              )}
            </p>
          </div>
          <p>
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={state.input?.title}
              required
            />
            {state.errors?.title && (
              <span className={classes["error-text"]}>
                {state.errors.title}
              </span>
            )}
          </p>
          <p>
            <label htmlFor="summary">Short Summary</label>
            <input
              type="text"
              id="summary"
              name="summary"
              defaultValue={state.input?.summary}
              required
            />
            {state.errors?.summary && (
              <span className={classes["error-text"]}>
                {state.errors.summary}
              </span>
            )}
          </p>
          <p>
            <label htmlFor="instructions">Instructions</label>
            {state.errors?.instructions && (
              <span className={classes["error-text"]}>
                {state.errors.instructions}
              </span>
            )}
            <textarea
              id="instructions"
              name="instructions"
              rows="10"
              defaultValue={state.input?.instructions}
              required
            ></textarea>
          </p>
          <ImagePicker
            label="Image"
            name="image"
            resetTrigger={state.attempt}
          />
          {state.errors?.image && (
            <span className={classes["error-text"]}>{state.errors.image}</span>
          )}
          <p className={classes.actions}>
            <MealShareSubmit />
          </p>
        </form>
      </main>
    </>
  );
}
