import CallToActionButton from "@/app/components/ui/CallToActionButton";
import ScrollReveal from "@/app/components/ui/ScrollReveal";
import styles from "./FigmaHomeGetStarted.module.css";

export default function FigmaHomeGetStarted() {
  return (
    <section className={styles.section} aria-labelledby="get-started-title">
      <ScrollReveal className={styles.content} y={50} stagger={0.4}>
        <h2 id="get-started-title" className={styles.heading}>
          <span>LET’S CREATE SOMETHING</span>
          <span>TIMELESS</span>
        </h2>
        <CallToActionButton variant="shiny" href="/contact-us" className={styles.button}>
          Start Your Project
        </CallToActionButton>
      </ScrollReveal>
    </section>
  );
}

/* Previous CTA implementation retained for future reuse.
import CallToActionButton from "@/app/components/ui/CallToActionButton";
import Image from "next/image";
import { canOptimizeImage } from "@/app/lib/image-optimization";
import headingStyles from "./FigmaHomeSectionTitle.module.css";
import styles from "./FigmaHomeGetStarted.module.css";

export default function FigmaHomeGetStarted() {
  return (
    <section className={styles.section} aria-labelledby="get-started-title">
      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 global-section-padding accordion-content-container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <h2 id="get-started-title" className={`${headingStyles.headingSize} font-[family-name:var(--font-inter)]`}>
              Let&apos;s Build Something That Lasts.
            </h2>
            <p>
              Whether you&apos;re launching a new brand, modernising an existing
              platform, or exploring AI for the first time, we&apos;re ready to
              help you take the next step.
            </p>
            <CallToActionButton
              variant="shiny"
              href="/contact-us"
              className={`${styles.cta} !w-auto !min-w-[200px] sm:!min-w-[221px] whitespace-nowrap`}
            >
              Start Your Project
            </CallToActionButton>
          </div>

          <div className={styles.imageFrame}>
            <Image
              src="/figma-home/get-started.png"
              alt="Mobile commerce experience designed by ClearWave"
              fill
              className={styles.image}
              sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 42vw, 697px"
              unoptimized={!canOptimizeImage("/figma-home/get-started.png")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

*/
