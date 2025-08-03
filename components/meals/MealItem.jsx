/**
 * -> Here, the meal images are accessed via the `/public` folder, and their paths are stored in
 * a database.
 * -> Therefore, at build time, the input prop `image` holds a string value specifying the path
 * to an image, not an image object like we get when we import an image in NEXT.js.
 * -> When displaying images with the `Image` component, we should specify their dimensions, which
 * we are not aware of, since these images are supposed to be uploaded by users.
 * -> Therefore, include the `fill` prop while declaring the `Image` component; if you know the
 * image dimensions, specify them using `height` and `width` props instead.
 */

import Link from "next/link";
import Image from "next/image";

import classes from "./MealItem.module.css";

export default function MealItem({ title, slug, image, summary, creator }) {
  return (
    <article className={classes.meal}>
      <header>
        <div className={classes.image}>
          <Image src={image} alt={title} fill />
        </div>
        <div className={classes.headerText}>
          <h2>{title}</h2>
          <p>by {creator}</p>
        </div>
      </header>
      <div className={classes.content}>
        <p className={classes.summary}>{summary}</p>
        <div className={classes.actions}>
          <Link href={`/meals/${slug}`}>View Details</Link>
        </div>
      </div>
    </article>
  );
}
