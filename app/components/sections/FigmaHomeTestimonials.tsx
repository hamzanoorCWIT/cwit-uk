"use client";

import { useEffect, useState } from "react";
import type { HomeTestimonialItem } from "@/app/lib/home-normalize";
import styles from "./FigmaHomeOffers.module.css";

const AUTO_PLAY_MS = 5000;

type FigmaHomeTestimonialsProps = {
  testimonials?: HomeTestimonialItem[];
};

export default function FigmaHomeTestimonials({ testimonials = [] }: FigmaHomeTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const count = testimonials.length;
  const lastIndex = Math.max(0, count - 1);
  const hasMultiple = count > 1;
  const slide = testimonials[Math.min(activeIndex, lastIndex)];

  const goTo = (index: number) => {
    setActiveIndex(index);
  };

  const goPrev = () => {
    setActiveIndex((current) => (current === 0 ? lastIndex : current - 1));
  };

  const goNext = () => {
    setActiveIndex((current) => (current === lastIndex ? 0 : current + 1));
  };

  useEffect(() => {
    if (!hasMultiple) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || isHovered) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current === lastIndex ? 0 : current + 1));
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(interval);
  }, [hasMultiple, isHovered, lastIndex]);

  if (!count || !slide) return null;

  return (
    <div
      className="relative z-10 mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 global-section-padding accordion-content-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.testimonial}>
        <div className={styles.testimonialPhoto}>
          {testimonials.map((item, index) => (
            <img
              key={`${item.author}-${index}`}
              src={item.image}
              loading="lazy"
              decoding="async"
              alt={item.imageAlt}
              className={`${styles.testimonialImage} ${
                index === activeIndex ? styles.testimonialImageActive : ""
              }`}
              aria-hidden={index !== activeIndex}
            />
          ))}
          {hasMultiple ? (
            <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
              {testimonials.map((item, index) => (
                <button
                  key={`${item.author}-dot-${index}`}
                  type="button"
                  role="tab"
                  aria-label={`Show testimonial ${index + 1} of ${testimonials.length}`}
                  aria-selected={index === activeIndex}
                  className={index === activeIndex ? styles.activeDot : undefined}
                  onClick={() => goTo(index)}
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className={styles.testimonialContent}>
          <blockquote className={styles.quote} key={`quote-${activeIndex}`}>
            “{slide.quote}”
          </blockquote>
          <div className={styles.author} key={`author-${activeIndex}`}>
            <strong>{slide.author}</strong>
            <span>
              {slide.role}{" "}
              {slide.companyEm ? <em>{slide.company}</em> : slide.company}
            </span>
          </div>
          {hasMultiple ? (
            <div className={styles.testimonialNav} aria-label="Testimonial navigation">
              <button type="button" aria-label="Previous testimonial" onClick={goPrev}>
                ‹
              </button>
              <button type="button" aria-label="Next testimonial" onClick={goNext}>
                ›
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
