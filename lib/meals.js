/**
 * =========================== Using slugify and xss packages ===========================
 * -> slugify - used to generate slugs from the meals.title
 * -> xss - used to protect from XSS attacks, as the instructions content user provides is
 *  treated and inserted as bare HTML content
 */

import { redirect } from "next/navigation";
import sql from "better-sqlite3";
import slugify from "slugify";
import xss from "xss";
import fs from "node:fs";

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

export function getMeal(slug) {
  // not async

  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}

export async function insertMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true }); // a slug in all lowercase letters
  meal.instructions = xss(meal.instructions);

  // insert the image to `public/images/` folder
  const fileExtension = meal.image.name.split(".").pop(); // the last element
  const fileName = `${meal.slug}.${fileExtension}`;

  const writeStream = fs.createWriteStream(`public/images/${fileName}`);

  const imageBuffer = await meal.image.arrayBuffer();
  writeStream.write(Buffer.from(imageBuffer), (error) => {
    if (error) {
      throw new Error(
        `inserting image failed. (details - title: ${meal.title})`
      );
    }
  });

  // insert a new entry to meals.db
  meal.image = `/images/${fileName}`; // without `public/`

  db.prepare(
    `INSERT INTO meals (slug, title, image, summary, instructions, creator, creator_email) VALUES (
      @slug,
      @title,
      @image,
      @summary,
      @instructions,
      @name,
      @email
    );`
  ).run(meal);

  // redirect to the meals page
  redirect("/meals");
}
