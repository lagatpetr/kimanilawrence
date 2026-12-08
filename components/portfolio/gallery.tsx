"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { galleryImages } from "@/lib/gallery";

type GalleryImage = (typeof galleryImages)[number];
const allCategories = "All";
const categories = [allCategories, ...new Set(galleryImages.map(({ category }) => category))];

export function Gallery() {
  const [category, setCategory] = useState(allCategories);
  const [activeImage, setActiveImage] = useState<GalleryImage>(galleryImages[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const shownImages = galleryImages.filter((image) => category === allCategories || image.category === category);

  function openImage(image: GalleryImage, button: HTMLButtonElement) {
    trigger.current = button;
    setActiveImage(image);
    dialog.current?.showModal();
    closeButton.current?.focus();
  }

  return (
    <>
      <div className="gallery-filters" aria-label="Filter by category" role="group">
        {categories.map((item) => (
          <button
            key={item}
            className="button gallery-filter"
            aria-pressed={item === category}
            type="button"
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="card-grid">
        {shownImages.map((image) => (
          <article key={image.id} className="gallery-card">
            <button
              type="button"
              aria-label={`Enlarge ${image.title.toLowerCase()}`}
              onClick={(event) => openImage(image, event.currentTarget)}
            >
              <Image src={image.src} alt={image.alt} width={1200} height={900} sizes="(max-width: 520px) 90vw, (max-width: 800px) 45vw, 32vw" />
              <span>{image.caption}</span>
            </button>
          </article>
        ))}
      </div>
      <dialog
        className="gallery-dialog"
        ref={dialog}
        aria-labelledby="gallery-dialog-title"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="gallery-dialog-inner">
          <div className="gallery-dialog-header">
            <h2 id="gallery-dialog-title">{activeImage.title}</h2>
            <button className="button icon-button" ref={closeButton} type="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          <figure>
            <Image src={activeImage.src} alt={activeImage.alt} width={1200} height={900} sizes="(max-width: 800px) 90vw, 720px" />
            <figcaption>{activeImage.caption}</figcaption>
          </figure>
        </div>
      </dialog>
    </>
  );
}
