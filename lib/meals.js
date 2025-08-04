import sql from "better-sqlite3";

const db = sql("meals.db"); // no relative path?

// get meals data from the database
// we will make the function async (optional), to simulate a delay when loading meals data
export async function getMeals() {
  // add an artificial delay of 2 seconds
  await new Promise((resolve) => setTimeout(resolve, 2_000));

  // throw new Error("loading meals failed");

  // the following chained method call doesn't yield in a Promise
  return db.prepare("SELECT * FROM meals").all();
}
