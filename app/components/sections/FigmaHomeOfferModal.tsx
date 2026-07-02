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
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    const refreshTimer = window.setTimeout(() => {
      void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.refresh();
      });
    }, 150);

    return () => {
      window.clearTimeout(refreshTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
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
          className={styles.cards}
        />
      </div>
    </div>,
    document.body
  );
}
