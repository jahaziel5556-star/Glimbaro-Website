/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { ArrowIcon } from "./Icons";

const photos = [
  ["lamps.avif", "Bedroom with bedside lamps and a sofa"],
  ["sunlit.avif", "Two beds beside sunlit windows"],
  ["table.avif", "Bedroom with a small dining table and fridge"],
  ["two-beds.jpg", "Two beds, a TV and air conditioning"],
  ["bedside.jpg", "Fresh towels and bedside storage"],
  ["bedroom.avif", "Two beds with metal headboards"],
  ["window.avif", "Bedroom with a microwave and fridge in the adjoining space"],
  ["bathroom.jpg", "Bathroom with a tiled shower"],
  ["entrance.avif", "Glimbaro Guest House entrance"],
  ["cayon-street.avif", "The guest house on Cayon Street"],
];

const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/guest-photos/";

export function GuestGallery() {
  const [index, setIndex] = useState(0);
  const [file, caption] = photos[index];
  const step = (by: number) => setIndex((current) => (current + by + photos.length) % photos.length);

  return (
    <section className="guest-gallery" aria-label="Guest house photos" onKeyDown={(event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }}>
      <img className="gallery-main" src={base + file} alt={caption} loading="lazy" />
      <div className="gallery-controls">
        <button aria-label="Previous photo" onClick={() => step(-1)}><ArrowIcon /></button>
        <span aria-live="polite">{index + 1} / {photos.length} &nbsp; {caption}</span>
        <button aria-label="Next photo" onClick={() => step(1)}><ArrowIcon /></button>
      </div>
      <div className="gallery-thumbs">
        {photos.map(([name, description], i) => (
          <button key={name} onClick={() => setIndex(i)} aria-pressed={index === i} aria-label={description}>
            <img src={base + name} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </section>
  );
}
