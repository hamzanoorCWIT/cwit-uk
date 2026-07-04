"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { HomeOurWorkItem, HomeOurWorkProps } from "@/app/lib/home-normalize";
import { resolveImageUrl } from "@/app/lib/our-work-api";
import styles from "./FigmaHomeOurWork.module.css";
import headingStyles from "./FigmaHomeSectionTitle.module.css";

function plainText(value: string | undefined): string {
  return (value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function toTitleCase(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

function getCardPosition(index: number, activeIndex: number, total: number): -1 | 0 | 1 | 2 {
  if (total <= 1) return 0;
  const current = activeIndex % total;
  if (index === current) return 0;
  if (index === (current - 1 + total) % total) return -1;
  if (index === (current + 1) % total) return 1;
  return 2;
}

type WorkCarouselItem = {
  item: HomeOurWorkItem & { image: string };
  logicalIndex: number;
  variant: "default" | "lead-clone" | "trail-clone";
};

function buildCarouselItems(
  workItems: Array<HomeOurWorkItem & { image: string }>
): WorkCarouselItem[] {
  if (workItems.length <= 1) {
    return workItems.map((item, index) => ({
      item,
      logicalIndex: index,
      variant: "default" as const,
    }));
  }

  const lastIndex = workItems.length - 1;

  return [
    {
      item: workItems[lastIndex],
      logicalIndex: lastIndex,
      variant: "lead-clone" as const,
    },
    ...workItems.map((item, index) => ({
      item,
      logicalIndex: index,
      variant: "default" as const,
    })),
    {
      item: workItems[0],
      logicalIndex: 0,
      variant: "trail-clone" as const,
    },
  ];
}

function getCarouselPosition(
  entry: WorkCarouselItem,
  activeIndex: number,
  total: number
): -1 | 0 | 1 | 2 {
  if (entry.variant === "lead-clone") return -1;
  if (entry.variant === "trail-clone") return 1;
  return getCardPosition(entry.logicalIndex, activeIndex, total);
}

export default function FigmaHomeOurWork({
  titleOverride,
  sectionSubtitle,
  ctaLabel = "View All Projects",
  ctaHref = "/our-work",
  items = [],
}: HomeOurWorkProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackOffset, setTrackOffset] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const workItems = useMemo(
    () =>
      items
        .map((item) => ({
          ...item,
          image: resolveImageUrl(item.image) || item.image,
        }))
        .filter((item) => Boolean(item.image)),
    [items]
  );

  const carouselItems = useMemo(() => buildCarouselItems(workItems), [workItems]);
  const leadCloneCount = workItems.length > 1 ? 1 : 0;

  const updateTrackOffset = useCallback(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track || !workItems.length) return;

    const firstCard = track.children[leadCloneCount] as HTMLElement | undefined;
    const cardWidth = firstCard?.offsetWidth ?? 0;
    if (!cardWidth) return;

    const styles = getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const carouselWidth = carousel.offsetWidth;
    const currentIndex = activeIndex;
    const domActiveIndex = currentIndex + leadCloneCount;

    setTrackOffset(carouselWidth / 2 - cardWidth / 2 - domActiveIndex * (cardWidth + gap));
  }, [activeIndex, leadCloneCount, workItems.length]);

  useLayoutEffect(() => {
    updateTrackOffset();
  }, [updateTrackOffset]);

  useEffect(() => {
    const carousel = carouselRef.current;
    const track = trackRef.current;
    if (!carousel || !track) return;

    const resizeObserver = new ResizeObserver(() => updateTrackOffset());
    resizeObserver.observe(carousel);
    resizeObserver.observe(track);

    window.addEventListener("resize", updateTrackOffset);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateTrackOffset);
    };
  }, [updateTrackOffset]);

  const lastIndex = workItems.length - 1;
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === lastIndex;

  const showPrevious = () => {
    if (isFirst) return;
    setActiveIndex((current) => current - 1);
  };

  const showNext = () => {
    if (isLast) return;
    setActiveIndex((current) => current + 1);
  };

  if (!workItems.length) return null;

  const currentItem = workItems[activeIndex];
  const sectionTitle = toTitleCase(titleOverride?.trim() || "Featured Work");
  const sectionSubtitleText =
    sectionSubtitle === undefined ? "Ideas Brought to Life." : sectionSubtitle.trim();

  return (
    <section className={styles.section} aria-labelledby="figma-home-our-work-title" data-section-theme="light">
      <div className={styles.header}>
        <h2 id="figma-home-our-work-title" className={`${styles.title} ${headingStyles.heading} ${headingStyles.headingCenter}`}>
          {sectionTitle}
        </h2>
        {sectionSubtitleText ? <p className={styles.subtitle}>{sectionSubtitleText}</p> : null}
      </div>

      <div ref={carouselRef} className={styles.carousel} aria-label="Featured projects" aria-live="polite">
        <div
          ref={trackRef}
          className={styles.carouselTrack}
          style={{ transform: `translateX(${trackOffset}px)` }}
        >
          {carouselItems.map((entry) => {
            const { item, logicalIndex, variant } = entry;
            const position = getCarouselPosition(entry, activeIndex, workItems.length);
            const isActive = position === 0;
            const isClone = variant !== "default";

            return (
              <article
                key={`${item.link || item.title}-${variant}-${logicalIndex}`}
                className={styles.card}
                data-active={isActive ? "true" : "false"}
                data-position={position}
                data-clone={isClone ? "true" : undefined}
                aria-hidden={isClone ? true : undefined}
              >
                <Link
                  href={item.link?.trim() || "/our-work"}
                  className={styles.cardLink}
                  aria-label={isActive ? `View ${item.title}` : `Show ${item.title}`}
                  aria-current={isActive ? "true" : undefined}
                  tabIndex={isClone ? -1 : undefined}
                  onClick={(event) => {
                    if (isActive) return;
                    event.preventDefault();
                    if (variant === "lead-clone" && activeIndex === 0) return;
                    if (variant === "trail-clone" && activeIndex === lastIndex) return;
                    setActiveIndex(logicalIndex);
                  }}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className={styles.image}
                    sizes="(max-width: 767px) 88vw, (max-width: 1279px) 72vw, 58vw"
                    unoptimized
                    onLoad={updateTrackOffset}
                  />
                  <span className={styles.imageShade} aria-hidden />
                  <span className={styles.cardContent}>
                    {item.subtitle?.trim() ? (
                      <span className={styles.category}>{plainText(item.subtitle)}</span>
                    ) : null}
                    <span className={styles.cardTitle}>{plainText(item.title)}</span>
                    {plainText(item.description) ? (
                      <span className={styles.description}>
                        {plainText(item.description)}
                      </span>
                    ) : null}
                  </span>
                </Link>

                {isActive && workItems.length > 1 ? (
                  <div className={styles.controls} aria-label="Portfolio navigation">
                    <button
                      type="button"
                      className={styles.arrow}
                      onClick={showNext}
                      disabled={isLast}
                      aria-label={
                        isLast
                          ? "Next project unavailable"
                          : `Next project: ${plainText(workItems[activeIndex + 1].title)}`
                      }
                      aria-disabled={isLast}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden>
                        <path d="m9 5 7 7-7 7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className={styles.arrow}
                      onClick={showPrevious}
                      disabled={isFirst}
                      aria-label={
                        isFirst
                          ? "Previous project unavailable"
                          : `Previous project: ${plainText(workItems[activeIndex - 1].title)}`
                      }
                      aria-disabled={isFirst}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden>
                        <path d="m15 5-7 7 7 7" />
                      </svg>
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        {workItems.length > 1 ? (
          <>
            <div className={styles.indicators} role="tablist" aria-label="Portfolio slides">
              {workItems.map((project, index) => {
                const isIndicatorActive = index === activeIndex;

                return (
                <button
                  key={`${project.link || project.title}-indicator-${index}`}
                  type="button"
                  role="tab"
                  className={styles.indicator}
                  aria-label={`Show ${project.title}`}
                  aria-selected={isIndicatorActive}
                  aria-current={isIndicatorActive ? "true" : undefined}
                  data-active={isIndicatorActive ? "true" : "false"}
                  onClick={() => setActiveIndex(index)}
                />
              );
              })}
            </div>

            <span className={styles.srOnly}>
              Showing {plainText(currentItem.title)}
            </span>
          </>
        ) : null}
      </div>

      <Link href={ctaHref} className={styles.cta}>
        {ctaLabel}
      </Link>
    </section>
  );
}
