"use client";

import { useFormStatus } from "react-dom";

export default function MealShareSubmit() {
  // which form we are referring to? - the form in which we are calling the hook
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Share Meal"}
    </button>
  );
}
