"use client";

import { useState, useRef } from "react";
import Image from "next/image";

import classes from "./ImagePicker.module.css";

// we are alreay inside a <form>
export default function ImagePicker({ label, name }) {
  const [pickedImageFile, setPickedImageFile] = useState(null);
  const input = useRef();

  function handlePickImage() {
    // click the file input programmatically
    input.current.click();
  }

  function handleImageChange(event) {
    console.log("ImagePicker - handleImageChange - I'm here");

    // get the picked image file
    const imageFile = event.target.files[0];
    if (!imageFile) {
      return;
    }

    // preview the image
    const fileReader = new FileReader();
    fileReader.onload = () => {
      setPickedImageFile(fileReader.result);
    };
    fileReader.readAsDataURL(imageFile);
  }

  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        {pickedImageFile && (
          <div className={classes.preview}>
            <Image src={pickedImageFile} alt="user selected image" fill />
          </div>
        )}
        <input
          ref={input}
          id={name}
          name={name}
          type="file"
          accept="image/png, image/jpeg"
          onChange={handleImageChange}
          className={classes.input}
          required
        />
        <button
          type="button"
          onClick={handlePickImage}
          className={classes.button}
        >
          Pick an image
        </button>
      </div>
    </div>
  );
}
