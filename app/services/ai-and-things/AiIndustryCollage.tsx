"use client";

import { useState, type ReactNode } from "react";
import styles from "./AiFigmaPage.module.css";

export default function AiIndustryCollage({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string>();

  return (
    <div
      className={styles.industryArt}
      data-active={active}
      onPointerOver={(event) => {
        if (event.pointerType === "touch") return;
        const photo = (event.target as HTMLElement).closest<HTMLElement>("[data-industry]");
        if (photo) setActive(photo.dataset.industry);
      }}
      // Keep the layout stable across the gaps and the photos' moving edges.
      onPointerLeave={() => setActive(undefined)}
    >
      {children}
    </div>
  );
}
