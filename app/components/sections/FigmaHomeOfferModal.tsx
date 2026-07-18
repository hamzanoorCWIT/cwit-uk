"use client";

import { lockPageScroll, unlockPageScroll } from "@/app/lib/scroll-lock";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import StudioServiceCards from "./StudioServiceCards";
import type { OfferModalContent } from "@/app/lib/home-offers-types";
import styles from "./FigmaHomeOfferModal.module.css";

type FigmaHomeOfferModalProps = {
  content: OfferModalContent;
  onClose: () => void;
};

export default function FigmaHomeOfferModal({ content, onClose }: FigmaHomeOfferModalProps) {
  useEffect(() => {
    lockPageScroll("modal");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      unlockPageScroll();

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

      <div className={styles.scroll} data-lenis-prevent>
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
