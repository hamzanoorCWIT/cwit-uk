"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import StudioServiceCards from "./StudioServiceCards";
import type { OfferModalContent } from "./figma-home-offers-data";
import styles from "./FigmaHomeOfferModal.module.css";

type FigmaHomeOfferModalProps = {
  content: OfferModalContent;
  onClose: () => void;
};

export default function FigmaHomeOfferModal({ content, onClose }: FigmaHomeOfferModalProps) {
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const previousBodyOverflow = body.style.overflow;
    const previousBodyPaddingRight = body.style.paddingRight;
    const previousHtmlOverflow = html.style.overflow;

    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = previousBodyOverflow;
      body.style.paddingRight = previousBodyPaddingRight;
      html.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);

      window.scrollTo({ left: 0 });

      requestAnimationFrame(() => {
        void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          ScrollTrigger.refresh();
        });
      });
    };
  }, [onClose]);

  if (typeof document === "undefined") return null;

  const modalTitle = content.bannerTitle || content.detailCards[0]?.title || "Service details";

  return createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={modalTitle}>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Close service details">
        <span aria-hidden="true">&times;</span>
      </button>

      <div className={styles.scroll}>
        <StudioServiceCards
          cards={content.detailCards}
          contentOverlapMaxWidth={1620}
          transparentBackground
          className={styles.cards}
        />
      </div>
    </div>,
    document.body
  );
}
