"use client";

import type { StaticImageData } from "next/image";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type TestimonialData = {
  avatar: StaticImageData;
  name: string;
  role: string;
  quote: string;
  accent?: string;
};

export function TestimonialCarousel({
  items,
  autoplay = false,
  autoplayMs = 5000,
}: {
  items: TestimonialData[];
  autoplay?: boolean;
  autoplayMs?: number;
}) {
  const [active, setActive] = useState(0);
  const count = items.length;
  const select = useCallback(
    (next: number) => setActive(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (!autoplay || count <= 1) return;
    const id = window.setInterval(() => select(active + 1), autoplayMs);
    return () => window.clearInterval(id);
  }, [active, autoplay, autoplayMs, count, select]);

  if (!count) return null;
  const item = items[active];

  return (
    <section
      className="agency-carousel"
      aria-label="Testimonials"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") select(active + 1);
        if (event.key === "ArrowLeft") select(active - 1);
      }}
    >
      <button className="agency-carousel__arrow agency-carousel__arrow--left" type="button" onClick={() => select(active - 1)} aria-label="Previous testimonial">
        &#8592;
      </button>
      <button className="agency-carousel__arrow agency-carousel__arrow--right" type="button" onClick={() => select(active + 1)} aria-label="Next testimonial">
        &#8594;
      </button>

      <article
        key={item.name}
        className="agency-carousel__slide"
        role="group"
        aria-label={`${active + 1} of ${count}`}
        aria-roledescription="slide"
      >
        <div className="agency-carousel__avatar">
          <Image src={item.avatar} alt={item.name} sizes="72px" placeholder="blur" />
          <span style={{ backgroundColor: item.accent }} aria-hidden="true">&quot;</span>
        </div>
        <h3>{item.name}</h3>
        <p className="agency-carousel__role" style={{ color: item.accent }}>{item.role}</p>
        <p className="agency-carousel__quote">{item.quote}</p>
      </article>

      <div className="agency-carousel__dots">
        {items.map((dot, index) => (
          <button
            key={dot.name}
            type="button"
            aria-label={`Go to testimonial ${index + 1}`}
            aria-current={index === active ? "true" : undefined}
            onClick={() => select(index)}
          />
        ))}
      </div>
    </section>
  );
}
