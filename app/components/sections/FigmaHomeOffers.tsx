import CallToActionButton from "../ui/CallToActionButton";
import FigmaHomeClientLogos from "./FigmaHomeClientLogos";
import FigmaHomeOffersCarousel from "./FigmaHomeOffersCarousel";
import FigmaHomeTestimonials from "./FigmaHomeTestimonials";
import { offerColumns } from "./figma-home-offers-data";
import headingStyles from "./FigmaHomeSectionTitle.module.css";
import styles from "./FigmaHomeOffers.module.css";

export default function FigmaHomeOffers() {
  return (
    <section className={styles.offers} aria-labelledby="new-home-offers-title">
      <div className={styles.offerHeader}>
        <div>
          <h2 id="new-home-offers-title" className={headingStyles.heading}>
            What we offer
          </h2>
          <p>Delivering digital solutions for global brands, government entities, and growing businesses.</p>
        </div>
        <CallToActionButton
          variant="shiny"
          href="/services"
          className={`${styles.offerCta} !w-auto !min-w-[200px] sm:!min-w-[221px] whitespace-nowrap`}
        >
          ALL SERVICES
        </CallToActionButton>
      </div>

      <FigmaHomeOffersCarousel columns={offerColumns} />

      <FigmaHomeTestimonials />

      <FigmaHomeClientLogos />
    </section>
  );
}
