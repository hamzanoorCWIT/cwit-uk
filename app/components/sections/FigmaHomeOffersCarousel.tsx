"use client";

import Image from "next/image";
import { canOptimizeImage } from "@/app/lib/image-optimization";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FigmaHomeOfferModal from "./FigmaHomeOfferModal";
import { getOfferModalContent } from "./figma-home-offers-data";
import type { HomeOfferCard } from "@/app/lib/home-offers-types";
import styles from "./FigmaHomeOffers.module.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export type OfferCard = HomeOfferCard;

type FigmaHomeOffersCarouselProps = {
  columns: OfferCard[][];
};

export default function FigmaHomeOffersCarousel({ columns }: FigmaHomeOffersCarouselProps) {
  const [selectedCard, setSelectedCard] = useState<OfferCard | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;

    const container = containerRef.current;
    const track = trackRef.current;

    gsap.set(track, { x: 0 });

    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth;
      const containerWidth = container.clientWidth;
      return -(trackWidth - containerWidth);
    };

    const initialScrollAmount = getScrollAmount();
    if (initialScrollAmount >= 0) return;

    const scrollTween = gsap.to(track, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "center center",
        end: () => `+=${Math.abs(getScrollAmount())}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [columns]);

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>, card: OfferCard) => {
    if (!card.modalContent) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedCard(card);
    }
  };

  const selectedModalContent = selectedCard ? getOfferModalContent(selectedCard) : null;

  return (
    <>
      <div ref={containerRef} className={styles.offerScroller} aria-label="Services">
        <div ref={trackRef} className={styles.offerTrack}>
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className={styles.offerColumn}>
              {column.map((card, cardIndex) => (
                <article
                  key={`${card.kind}-${card.title}-${cardIndex}`}
                  className={`${styles.offerCard} ${card.mini ? styles.offerCardMini : ""}`}
                  data-kind={card.kind}
                  role={card.modalContent ? "button" : undefined}
                  tabIndex={card.modalContent ? 0 : undefined}
                  aria-label={
                    card.modalContent
                      ? `View details for ${card.title}`
                      : undefined
                  }
                  onClick={
                    card.modalContent ? () => setSelectedCard(card) : undefined
                  }
                  onKeyDown={(event) => handleCardKeyDown(event, card)}
                >
                  {card.background ? (
                    card.kind === "chatbots" ? (
                      <div className={styles.offerCardSurface}>
                        <img className={styles.offerBg} src={card.background} alt="" draggable={false} />
                      </div>
                    ) : (
                      <img className={styles.offerBg} src={card.background} alt="" draggable={false} />
                    )
                  ) : null}
                  {card.art ? (
                    card.kind === "chatbots" ? (
                      <div className={styles.offerArtWrap}>
                        <img className={styles.offerArt} src={card.art} alt="" draggable={false} />
                      </div>
                    ) : (
                      <img className={styles.offerArt} src={card.art} alt="" draggable={false} />
                    )
                  ) : null}
                  <div className={styles.offerContent}>
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </div>
                  {card.modalContent ? (
                    <span className={styles.offerExpand} aria-hidden="true">
                      <Image
                        src="/imgs/full-screen.png"
                        alt=""
                        width={32}
                        height={32}
                        className={styles.offerExpandIcon}
                        unoptimized={!canOptimizeImage("/imgs/full-screen.png")}
                        draggable={false}
                      />
                    </span>
                  ) : null}
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>

      {selectedModalContent ? (
        <FigmaHomeOfferModal content={selectedModalContent} onClose={() => setSelectedCard(null)} />
      ) : null}
    </>
  );
}
