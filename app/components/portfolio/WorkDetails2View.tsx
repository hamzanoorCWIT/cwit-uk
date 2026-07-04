import Image from "next/image";
import WorkDetails2ContactForm from "@/app/work-details-2/WorkDetails2ContactForm";
import WorkDetails2Metrics from "@/app/work-details-2/WorkDetails2Metrics";
import WorkDetails2Showcase from "@/app/work-details-2/WorkDetails2Showcase";
import WorkDetails2MoreWork from "@/app/work-details-2/WorkDetails2MoreWork";
import type { WorkDetailsV2ViewModel } from "@/app/lib/portfolio-work-details-v2";
import styles from "@/app/work-details-2/work-details-2.module.css";

type WorkDetails2ViewProps = {
  data: WorkDetailsV2ViewModel;
};

export default function WorkDetails2View({ data }: WorkDetails2ViewProps) {
  const {
    overviewHtml,
    brandName,
    brandLogoUrl,
    deliverablesLabel,
    deliverablesText,
    platformsText,
    heroImage,
    heroAlt,
    storyTitle,
    storyHtml,
    chips,
    metrics,
    featureImage,
    featureAlt,
    showcaseCards,
    testimonial,
    contactHeadingSub,
    contactHeadingMain,
    relatedWork,
    relatedWorkCtaLabel,
  } = data;

  return (
    <main className={styles.page}>
      <section className={styles.overview}>
        <div className={styles.overviewCard}>
          {overviewHtml ? (
            <h1
              className={styles.overviewTitle}
              dangerouslySetInnerHTML={{ __html: overviewHtml }}
            />
          ) : null}
          <div className={styles.metaRow}>
            <div className={styles.brand}>
              {brandLogoUrl ? (
                <span className={styles.brandMark}>
                  <Image
                    src={brandLogoUrl}
                    alt=""
                    width={34}
                    height={34}
                    className="h-full w-full object-contain"
                    unoptimized
                  />
                </span>
              ) : (
                <span className={styles.brandMark} aria-hidden="true">
                  ✦
                </span>
              )}
              <span>{brandName}</span>
            </div>
            {deliverablesText ? (
              <>
                <span className={styles.metaDivider} aria-hidden="true" />
                <div className={styles.metaBlock}>
                  <span>{deliverablesLabel}:</span>
                  <strong>{deliverablesText}</strong>
                </div>
              </>
            ) : null}
            {platformsText ? (
              <>
                <span className={styles.metaDivider} aria-hidden="true" />
                <div className={styles.metaBlock}>
                  <span>Platforms:</span>
                  <strong>{platformsText}</strong>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {heroImage ? (
        <section className={styles.heroMedia}>
          <Image
            src={heroImage}
            alt={heroAlt}
            fill
            priority
            sizes="100vw"
            unoptimized
          />
        </section>
      ) : null}

      {(storyTitle || storyHtml || chips.length > 0) && (
        <section className={styles.story}>
          <span className={styles.storyDot} aria-hidden="true" />
          {storyTitle ? <h2>{storyTitle}</h2> : null}
          {storyHtml ? (
            <div
              className={styles.storyText}
              dangerouslySetInnerHTML={{ __html: storyHtml }}
            />
          ) : null}
          {chips.length > 0 ? (
            <div className={styles.chips}>
              {chips.map((chip) => (
                <span className={styles.chip} key={chip}>
                  {chip}
                </span>
              ))}
            </div>
          ) : null}
        </section>
      )}

      <WorkDetails2Metrics metrics={metrics} />

      {featureImage ? (
        <section className={styles.featureImage}>
          <Image src={featureImage} alt={featureAlt} fill sizes="100vw" unoptimized />
        </section>
      ) : null}

      <WorkDetails2Showcase cards={showcaseCards} />

      {testimonial ? (
        <section className={styles.testimonial}>
          <blockquote className={styles.quote}>
            <span dangerouslySetInnerHTML={{ __html: testimonial.quoteHtml }} />
          </blockquote>
          <div className={styles.quoteFooter}>
            <strong>{testimonial.author}</strong>
            {testimonial.role ? <span>{testimonial.role}</span> : null}
          </div>
        </section>
      ) : null}

      <WorkDetails2ContactForm
        headingSub={contactHeadingSub}
        headingMain={contactHeadingMain}
      />

      <WorkDetails2MoreWork items={relatedWork} ctaLabel={relatedWorkCtaLabel} />
    </main>
  );
}
