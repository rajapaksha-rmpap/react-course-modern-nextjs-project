// add "use client" directive to enable client-side components
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

import burgerImg from "@/assets/burger.jpg";
import curryImg from "@/assets/curry.jpg";
import dumplingsImg from "@/assets/dumplings.jpg";
import macncheeseImg from "@/assets/macncheese.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import schnitzelImg from "@/assets/schnitzel.jpg";
import tomatoSaladImg from "@/assets/tomato-salad.jpg";

import classes from "./Slideshow.module.css";

const images = [
  { image: burgerImg, alt: "Burger" },
  { image: curryImg, alt: "Curry" },
  { image: dumplingsImg, alt: "Chineese Dumplings" },
  { image: macncheeseImg, alt: "Mac & Cheese" },
  { image: pizzaImg, alt: "Pizza" },
  { image: schnitzelImg, alt: "Chicken Schnitzel" },
  { image: tomatoSaladImg, alt: "Tomato Salad" },
];

export default function Slideshow() {
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImgIndex((prevIndex) => (prevIndex + 1) % images.length);

      // return a clean up function to clear the interval when the component unmounts
      return () => clearInterval(interval);
    }, 5_000);
  }, []);

  return (
    <div className={classes.slideshow}>
      {images.map(({ image, alt }, index) => (
        <Image
          key={index}
          src={image}
          alt={alt}
          className={index === activeImgIndex ? classes.active : ""}
        />
      ))}
    </div>
  );
}
