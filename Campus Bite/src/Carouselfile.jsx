import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ slides, onSelectCategory }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !slides.length) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (!slides.length) return null;

  const current = slides[index];
  const go = (delta) =>
    setIndex((prev) => (prev + delta + slides.length) % slides.length);

  return (
    <section
      className="cb-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Canteen Slides"
    >
      <div className="cb-carousel-track">
        {slides.map((slide, i) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            className={`cb-carousel-img ${i === index ? "active" : ""}`}
          />
        ))}
        <div className="cb-carousel-scrim" />

        <div className="cb-carousel-caption">
          <h2>{current.title}</h2>
          <p>{current.subtitle}</p>
          <button
            type="button"
            className="cb-carousel-cta"
            onClick={() => onSelectCategory(current.key)}
          >
            Browse {current.title} →
          </button>
        </div>

        <button
          type="button"
          className="cb-carousel-nav prev"
          onClick={() => go(-1)}
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="cb-carousel-nav next"
          onClick={() => go(1)}
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>

        <div className="cb-carousel-dots">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={i === index ? "dot active" : "dot"}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}