"use client";

import { useEffect, useState } from "react";
import styles from "./FigmaHomeOffers.module.css";

const AUTO_PLAY_MS = 2000;

type TestimonialSlide = {
  image: string;
  imageAlt: string;
  quote: string;
  author: string;
  role: string;
  company?: string;
  companyEm?: boolean;
};

const testimonials: TestimonialSlide[] = [
  {
    image: "/figma-home/testimonial-photo.png",
    imageAlt: "Whitney Wolfe Herd sharing her ClearWave experience",
    quote:
      "We wanted a platform that understood our rhythm. The efficiency gains weren't just about speed, but about the quality of the decisions we were able to make together.",
    author: "Whitney Wolfe Herd",
    role: "Founder at",
    company: "tinder",
    companyEm: true,
  },
  {
    image: "/figma-home/proof-projects.png",
    imageAlt: "Sarah Mitchell sharing her ClearWave experience",
    quote:
      "ClearWave helped us ship faster without compromising quality. The team understood our goals from day one and delivered a product our users love.",
    author: "Sarah Mitchell",
    role: "Product Director at",
    company: "Northline",
  },
  {
    image: "/figma-home/proof-services.png",
    imageAlt: "James Okonkwo sharing his ClearWave experience",
    quote:
      "From strategy to launch, the process felt structured and collaborative. Our new platform performs better and looks sharper across every device.",
    author: "James Okonkwo",
    role: "CEO at",
    company: "Venture Labs",
  },
  {
    image: "/figma-home/proof-scale.png",
    imageAlt: "Elena Vasquez sharing her ClearWave experience",
    quote:
      "The AI integrations they built saved our team hours every week. It's rare to find a partner that combines design excellence with deep technical skill.",
    author: "Elena Vasquez",
    role: "Head of Digital at",
    company: "Meridian Group",
  },
];

export default function FigmaHomeTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = testimonials[activeIndex];
  const lastIndex = testimonials.length - 1;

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
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current === lastIndex ? 0 : current + 1));
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(interval);
  }, [lastIndex]);

  return (
    <div className="relative z-10 mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 global-section-padding accordion-content-container">
      <div className={styles.testimonial}>
      <div className={styles.testimonialPhoto}>
        {testimonials.map((item, index) => (
          <img
            key={item.image}
            src={item.image}
            alt={item.imageAlt}
            className={`${styles.testimonialImage} ${
              index === activeIndex ? styles.testimonialImageActive : ""
            }`}
            aria-hidden={index !== activeIndex}
          />
        ))}
        <button className={styles.play} type="button" aria-label="Play client story">
          <span aria-hidden="true">▷</span>
        </button>
        <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
          {testimonials.map((item, index) => (
            <button
              key={item.author}
              type="button"
              role="tab"
              aria-label={`Show testimonial ${index + 1} of ${testimonials.length}`}
              aria-selected={index === activeIndex}
              className={index === activeIndex ? styles.activeDot : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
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
        <div className={styles.testimonialNav} aria-label="Testimonial navigation">
          <button type="button" aria-label="Previous testimonial" onClick={goPrev}>
            ‹
          </button>
          <button type="button" aria-label="Next testimonial" onClick={goNext}>
            ›
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
