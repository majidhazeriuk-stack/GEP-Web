import { useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type ImageGalleryProps = { images: readonly string[]; alt: string };
export default function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [index, setIndex] = useState(0);
  function move(direction: number) {
    setIndex(current => (current + direction + images.length) % images.length);
  }
  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
  }
  if (!images.length) return null;
  return (
    <div className="image-gallery" onKeyDown={handleKeys}>
      <div className="gallery-main">
        <img src={images[index]} alt={`${alt} — view ${index + 1}`} />
        {images.length > 1 && (
          <>
            <button
              className="gallery-arrow previous"
              onClick={() => move(-1)}
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              className="gallery-arrow next"
              onClick={() => move(1)}
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
        <span className="gallery-count" aria-live="polite">
          {index + 1} / {images.length}
        </span>
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbnails" aria-label="Select a gallery image">
          {images.map((image, i) => (
            <button
              key={image}
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={index === i}
              className={index === i ? "selected" : ""}
            >
              <img src={image} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
