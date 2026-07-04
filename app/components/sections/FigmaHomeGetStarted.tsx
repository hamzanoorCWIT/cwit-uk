import Image from "next/image";
import Link from "next/link";
import headingStyles from "./FigmaHomeSectionTitle.module.css";
import styles from "./FigmaHomeGetStarted.module.css";

export default function FigmaHomeGetStarted() {
  return (
    <section className={styles.section} aria-labelledby="get-started-title">
      <div className="relative z-10 mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 global-section-padding accordion-content-container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <h2 id="get-started-title" className={headingStyles.heading}>
              Let&apos;s Build Something That Lasts.
            </h2>
            <p>Whether you're launching a new brand, modernising an existing platform, or exploring AI for the first time, we're ready to help you take the next step.</p>
            <Link href="/contact-us" className={styles.cta}>
              Start Your Project
            </Link>
          </div>

          <div className={styles.imageFrame}>
            <Image
              src="/figma-home/get-started.png"
              alt="Mobile commerce experience designed by ClearWave"
              fill
              className={styles.image}
              sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 42vw, 697px"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}
