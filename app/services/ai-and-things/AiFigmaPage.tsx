/* eslint-disable @next/next/no-img-element */
import { serviceCtaText } from "@/app/lib/service-cta";
import { Fragment } from "react";
import aiPageDefaults from "@/app/lib/ai-page-defaults.json";
import type { AiPageContent } from "@/app/lib/ai-page-content";
import Link from "next/link";
import AiCurvedGallery from "./AiCurvedGallery";
import AiPageReveal from "./AiPageReveal";
import AiIndustryCollage from "./AiIndustryCollage";
import AiFaqList from "./AiFaqList";
import CinematicStoneReveal from "@/app/components/sections/CinematicStoneReveal";
import AiLabShowcase from "./AiLabShowcase";
import styles from "./AiFigmaPage.module.css";

/*
 * Copies of the strip laid end to end. The loop shifts by exactly one copy, so
 * there must be enough of them that the strip still covers the frame at full
 * shift: copies * copyWidth >= widestFrame + copyWidth. Six covers past 4000px.
 * Keep in step with `--marquee-copies` in the stylesheet.
 */
const MARQUEE_COPIES = 6;

function IndustryArrow() {
  return (
    <svg className={styles.industryArrow} viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <path d="M4 8C36 1 52 15 46 36M34 28L46 39L59 28" stroke="#e8b900" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneMarquee({ images }: { images: string[] }) {
  return (
    <div className={styles.phoneMarquee} aria-label="AI interface previews">
      <div className={styles.marqueeTrack}>
        {Array.from({ length: MARQUEE_COPIES }, (_, copy) => (
          <div className={styles.marqueeGroup} key={copy} aria-hidden={copy > 0}>
            {images.map((src, index) => (
              // Height comes from the position within the strip, not the DOM, so
              // every copy repeats the same silhouette and the seam disappears.
              <div className={styles.phoneTile} data-variant={index % 4} key={src}>
                <img loading="lazy" decoding="async" src={src} alt="" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <span className={styles.phoneFadeLeft} aria-hidden="true" />
      <span className={styles.phoneFadeRight} aria-hidden="true" />
    </div>
  );
}

/*
 * Hand-drawn accents from the reference frame. Inline SVG rather than exported
 * artwork so they stay crisp at any size and scale with the collage stage.
 */
function lines(value: string) {
  return value.split(/\r?\n/).map((line, index) => (
    <Fragment key={index}>{index > 0 && <br />}{line}</Fragment>
  ));
}

export default function AiFigmaPage({ content }: { content: AiPageContent }) {
  const { asset, labSlides, stoneRevealHeadline, stoneRevealCards, caseStudies, metrics, faqs, navLinks, serviceLinks, copy, links } = content;
  return (
    <main className={styles.page} data-section-theme="light" data-ai-page>
      {/* Entrance reveals for the whole page. Drives the `data-reveal`
          attributes below; adds no markup of its own. */}
      <AiPageReveal root="[data-ai-page]" />

      <section className={styles.hero} data-section-theme="dark" data-reveal-onload>
        <div className={styles.heroBg} aria-hidden="true">
          <img fetchPriority="high" decoding="async" src={asset.hero} alt="" />
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <h1 data-reveal>
              {lines(copy.heroTitle)}
            </h1>
            <p className={styles.heroTrust} data-reveal>{lines(copy.heroTrust)}</p>
            <div className={styles.heroAvatars} aria-hidden="true" data-reveal>
              {asset.avatars.map((src) => (
                <img decoding="async" src={src} alt="" key={src} />
              ))}
            </div>
          </div>
          <p className={styles.heroDesc} data-reveal>
            {copy.heroDescription.split(/\r?\n/).map((line, index) => <span key={index}>{line}</span>)}
          </p>
        </div>
      </section>

      <CinematicStoneReveal
        stoneSrc={asset.stone}
        slabSrc={asset.stoneSlab}
        beforeSlabSrc={asset.beforeSlab}
        skyVideoSrc={asset.skyVideo}
        headline={stoneRevealHeadline}
        cards={stoneRevealCards}
        lightExit
      />

      <section className={styles.buildSmarter} aria-labelledby="build-smarter-title">
        <h2 className={styles.buildSmarterTitle} id="build-smarter-title">
          {lines(copy.buildTitle)}
        </h2>
        <p className={styles.buildSmarterText}>
          {copy.buildDescription.split(/\r?\n/).map((line, index) => <span key={index}>{line}</span>)}
        </p>
        <AiCurvedGallery images={asset.curveGallery} />
      </section>

      <section className={styles.results} aria-labelledby="results-title">
        <div className={styles.resultsHeader}>
          <span className={styles.eyebrow} data-reveal>{lines(copy.resultsEyebrow)}</span>
          <h2 className={`${styles.sectionTitle} ${styles.resultsTitle}`} id="results-title" data-reveal>
            {lines(copy.resultsTitle)}
          </h2>
          <p className={styles.resultsText} data-reveal>
            {lines(copy.resultsDescription)}
          </p>
        </div>
        <div className={styles.metrics} data-reveal-stagger>
          {metrics.map((item) => (
            <div className={styles.metric} key={item.label}>
              <strong data-count>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.lab} aria-labelledby="lab-title">
        <div className={styles.labIntro} data-section-theme="light">
          <div className={styles.labIntroInner}>
            <h2 className={`${styles.sectionTitle} ${styles.labTitle}`} id="lab-title" data-reveal>
              {lines(copy.labTitle)}
            </h2>
            <p className={styles.labIntroText} data-reveal>
              {lines(copy.labDescription)}
            </p>
          </div>
        </div>
        <AiLabShowcase slides={labSlides} />
      </section>

      <section className={styles.cases} aria-labelledby="cases-title">
        <div className={styles.casesHeader}>
          <h2 className={`${styles.sectionTitle} ${styles.casesTitle}`} id="cases-title" data-reveal>
            {lines(copy.casesTitle)}
          </h2>
          <p className={styles.casesText} data-reveal>
            {lines(copy.casesDescription)}
          </p>
          <Link className={styles.button} href={links.cases} data-reveal>
            {lines(serviceCtaText(copy.casesCtaLabel))}
          </Link>
        </div>
        <div className={styles.casesGrid} data-reveal-stagger>
          {caseStudies.map((item) => {
            const Card = item.url ? "a" : "article";
            return (
            <Card className={styles.caseCard} key={item.title} href={item.url || undefined} target={item.url ? "_blank" : undefined} rel={item.url ? "noopener noreferrer" : undefined}>
              <div className={`${styles.caseImage} ${item.image && item.showRecycleLogo === "yes" ? styles.caseRecycle : ""}`}>
                <span className={styles.caseTag}>{item.tag}</span>
                {item.image && <img loading="lazy" decoding="async" src={item.image} alt="" />}
                {item.image && item.showRecycleLogo === "yes" && (
                  <div className={styles.caseLogo} aria-hidden="true">
                    <img loading="lazy" decoding="async" src={asset.recycleMark} alt="" />
                    <img loading="lazy" decoding="async" src={asset.recycleWordmark} alt="" />
                  </div>
                )}
              </div>
              <div className={styles.caseCaption}><h3>{item.title}</h3></div>
            </Card>
            );
          })}
        </div>
      </section>

      <section className={`${styles.section} ${styles.industries}`} aria-labelledby="industries-title">
        <div className={styles.sectionHeader}>
          <div>
            <h2 className={styles.sectionTitle} id="industries-title" data-reveal>
              {lines(copy.industriesTitle)}
            </h2>
            <p className={styles.sectionText} data-reveal>
              {lines(copy.industriesDescription)}
            </p>
          </div>
          <Link className={styles.button} href={links.industries} data-reveal>
            {lines(serviceCtaText(copy.industriesCtaLabel))}
          </Link>
        </div>
        {/*
         * The collage is one fixed-aspect stage and every piece is placed in
         * percentages of it, so the whole composition scales as a unit instead
         * of drifting apart the way absolute pixel offsets would.
         */}
        <AiIndustryCollage>
          <div className={`${styles.industryPhoto} ${styles.orb}`} data-industry="estate" tabIndex={0} role="img" aria-label={asset.industries.orbLabel.replace(/\r?\n/g, " ")}>
            <img loading="lazy" decoding="async" src={asset.industries.orb} alt="" />
          </div>
          <div className={`${styles.industryPhoto} ${styles.realEstate}`} data-industry="retail" tabIndex={0} role="img" aria-label={asset.industries.realEstateLabel.replace(/\r?\n/g, " ")}>
            <img loading="lazy" decoding="async" src={asset.industries.realEstate} alt="" />
          </div>
          <div className={`${styles.industryPhoto} ${styles.healthcare}`} data-industry="healthcare" tabIndex={0} role="img" aria-label={asset.industries.healthcareLabel.replace(/\r?\n/g, " ")}>
            <img loading="lazy" decoding="async" src={asset.industries.healthcare} alt="" />
          </div>

          <div className={`${styles.industryMark} ${styles.markRealEstate}`}>
            <img loading="lazy" decoding="async" className={styles.scribble} src={asset.industries.orbScribble} alt="" aria-hidden="true" />
            <span className={styles.industryLabel}>{lines(asset.industries.orbLabel)}<IndustryArrow /></span>
          </div>

          <div className={`${styles.industryMark} ${styles.markHealthcare}`}>
            <img loading="lazy" decoding="async" className={styles.scribble} src={asset.industries.healthcareScribble} alt="" aria-hidden="true" />
            <span className={styles.industryLabel}>{lines(asset.industries.healthcareLabel)}<IndustryArrow /></span>
          </div>

          <span className={`${styles.industryLabel} ${styles.labelRetail}`}>
            {lines(asset.industries.realEstateLabel)}
            <IndustryArrow />
          </span>
          <img loading="lazy" decoding="async" className={styles.scribbleArrows} src={asset.industries.realEstateScribble} alt="" aria-hidden="true" />
        </AiIndustryCollage>
      </section>

      <section className={styles.trusted} aria-labelledby="trusted-title">
        <div className={styles.trustedHeader}>
          <span className={styles.eyebrow} data-reveal>{lines(copy.trustedEyebrow)}</span>
          <h2 id="trusted-title" data-reveal>{lines(copy.trustedTitle)}</h2>
        </div>
        <div className={styles.trustedLogos} data-reveal-stagger>
          {asset.trust.map((src, index) => (
            <div className={styles.trustedLogo} key={`${src}-${index}`}>
              <img loading="lazy" decoding="async" src={src} alt="" />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={styles.faqLayout}>
          <span className={styles.eyebrow} data-reveal>{lines(copy.faqEyebrow)}</span>
          <div className={styles.faqMain}>
            <h2 className={styles.faqTitle} id="faq-title" data-reveal>
              {lines(copy.faqTitle)}
            </h2>
            <AiFaqList items={faqs} />
          </div>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="ai-cta-title">
        <div className={styles.ctaCopy}>
          <h2 className={styles.ctaTitle} id="ai-cta-title" data-reveal>
            {lines(copy.ctaTitle)}
          </h2>
          <p data-reveal>
            {lines(copy.ctaDescription)}
          </p>
        </div>
        <PhoneMarquee images={asset.marquee} />
        <Link className={`${styles.button} ${styles.buttonGreen}`} href={links.cta} data-reveal>
          {lines(serviceCtaText(copy.ctaLabel))}
        </Link>
      </section>

      <footer className={styles.footer} data-section-theme="dark">
        <div className={styles.footerGrid} data-reveal-stagger>
          <nav className={styles.footerCol} aria-label="Footer navigation">
            {navLinks.map((item) => (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>
          <nav className={styles.footerCol} aria-label="Services">
            {serviceLinks.map((item) => (
              <Link href={item.href} key={item.label}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className={styles.footerCol}>
            <p>{lines(aiPageDefaults.copy.address)}</p>
            <a className={styles.footerPhone} href={aiPageDefaults.links.phone}>
              <img loading="lazy" decoding="async" src={asset.phoneIcon} alt="" />
              {lines(aiPageDefaults.copy.phoneLabel)}
            </a>
            <div className={styles.socials} aria-label="Social links">
              <a className={`${styles.social} ${styles.socialLinkedin}`} href={aiPageDefaults.links.linkedin} aria-label="LinkedIn">
                <img loading="lazy" decoding="async" src={asset.linkedinIcon} alt="" />
              </a>
            </div>
          </div>
          <div className={styles.footerCol}>
            <p>{lines(copy.copyright)}</p>
            <p>{lines(copy.rights)}</p>
            <Link href={links.privacy}>{copy.privacyLabel}</Link>
            <Link href={links.terms}>{copy.termsLabel}</Link>
          </div>
        </div>
        <div className={styles.footerMark} aria-hidden="true">
          <img loading="lazy" decoding="async" src={asset.footerMark} alt="" />
        </div>
      </footer>
    </main>
  );
}
