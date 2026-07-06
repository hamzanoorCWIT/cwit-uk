import CallToActionButton from "../ui/CallToActionButton";
import FigmaHomeClientLogos from "./FigmaHomeClientLogos";
import FigmaHomeOffersCarousel from "./FigmaHomeOffersCarousel";
import FigmaHomeTestimonials from "./FigmaHomeTestimonials";
import { offerColumns } from "./figma-home-offers-data";
import headingStyles from "./FigmaHomeSectionTitle.module.css";
import styles from "./FigmaHomeOffers.module.css";
import type { HomeClientLogo, HomeTestimonialItem } from "@/app/lib/home-normalize";

type FigmaHomeOffersProps = {
  clientLogos?: HomeClientLogo[];
  testimonials?: HomeTestimonialItem[];
};

export default function FigmaHomeOffers({ clientLogos, testimonials }: FigmaHomeOffersProps) {
  return (
    <section className={styles.offers} aria-labelledby="new-home-offers-title" data-section-theme="light">
      <div className={styles.offerHeader}>
        <div>
          <h2 id="new-home-offers-title" className={headingStyles.heading}>
            Selected Expertise
          </h2>
          <p>Focused capabilities that help ambitious businesses build, grow, and evolve in an increasingly digital world.</p>
        </div>
        <CallToActionButton
          variant="shiny"
          href="/services"
          className={`${styles.offerCta} !w-auto !min-w-[200px] sm:!min-w-[221px] whitespace-nowrap`}
        >
          All Services
        </CallToActionButton>
      </div>

      <FigmaHomeOffersCarousel columns={offerColumns} />

      <FigmaHomeTestimonials testimonials={testimonials} />

      <FigmaHomeClientLogos logos={clientLogos} />
    </section>
  );
}
