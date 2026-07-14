import type { Metadata } from "next";
import Image from "next/image";

import DigitalExperienceBanner from "@/app/components/sections/DigitalExperienceBanner";
import bannerStyles from "@/app/components/sections/digital-experience-banner-tuned.module.css";
import Showcase from "@/app/components/sections/Showcase";
import FigmaHomeTestimonials from "@/app/components/sections/FigmaHomeTestimonials";
import type { HomeClientLogo, HomeTestimonialItem } from "@/app/lib/home-normalize";
import type { SliderCard } from "@/app/components/ui/HorizontalScrollSlider";
import aboutUsImg1 from "@/app/assets/imgs/Mask group (1).png";
import cwitLogoImg1 from "@/app/assets/imgs/cwit_logo_2.png";
import testimonialImg2 from "@/app/assets/imgs/flutter_app_1.png";
import testimonialImg3 from "@/app/assets/imgs/flutter_banner_1.png";

import styles from "./about-us.module.css";

export const metadata: Metadata = {
  title: "About Us | CWIT",
  description:
    "CWIT creates digital experiences, products, and systems that move businesses forward.",
};

const showcaseCards: SliderCard[] = [
  {
    type: "text",
    title: "10+ Years",
    subtitle: "of Digital Excellence",
    description: "Across UAE, UK & US markets",
    backgroundColor: "#141414",
    textColor: "text-white",
  },
  {
    type: "image",
    title: "300+ Projects",
    subtitle: "Delivered",
    description: "Across 25+ industries",
    image: "/figma-home/proof-projects.png",
    textColor: "text-white",
  },
  {
    type: "text",
    title: "AI-Driven",
    subtitle: "Automation",
    description: "Smart integrations in web & mobile solutions",
    backgroundColor: "#E3E3E3",
    textColor: "text-black",
  },
  {
    type: "image",
    title: "End-to-End",
    subtitle: "Services",
    description: "Design, Development, SEO, SMM & Branding",
    image: "/figma-home/proof-services.png",
    textColor: "text-white",
  },
  {
    type: "text",
    title: "3 Engagement",
    subtitle: "Models",
    description: "Classic / Agile / Venture",
    backgroundColor: "#141414",
    textColor: "text-white",
  },
  {
    type: "image",
    title: "Scalable",
    subtitle: "Solutions",
    description: "Built for startups to enterprise-level systems",
    image: "/figma-home/proof-scale.png",
    textColor: "text-white",
  },
];

const principles = [
  {
    title: "Understand",
    description: "We begin with the business problem, not the technology.",
  },
  {
    title: "Design",
    description: "Every experience should feel clear, useful and effortless.",
  },
  {
    title: "Build",
    description: "Our solutions are created with performance, scale and long-term growth in mind.",
  },
  {
    title: "Communicate",
    description: "Strong partnerships depend on honesty, visibility and clear decisions.",
  },
  {
    title: "Own",
    description: "We take responsibility for the quality and impact of our work.",
  },
  {
    title: "Improving",
    description: "We test, learn and continuously make the work better.",
  },
];

const testimonialItems: HomeTestimonialItem[] = [
  {
    image: "/figma-home/testimonial-photo.png",
    imageAlt: "Whitney Wolfe Herd portrait",
    quote:
      "We wanted a platform that understood our rhythm. The efficiency gains weren't just about speed, but about the quality of the decisions we were able to make together.",
    author: "Whitney Wolfe Herd",
    role: "Founder at",
    company: "tinder",
    companyEm: true,
  },
  {
    image: testimonialImg2.src,
    imageAlt: "Sarah Mitchell portrait",
    quote:
      "CWIT didn't just deliver a product — they became an extension of our team. Clear communication, sharp design thinking, and execution we could trust at every stage.",
    author: "Sarah Mitchell",
    role: "Head of Digital at",
    company: "Landmark Group",
  },
  {
    image: testimonialImg3.src,
    imageAlt: "James Okonkwo portrait",
    quote:
      "From strategy through launch, every detail felt intentional. The experience they built helped us move faster without compromising on quality or brand.",
    author: "James Okonkwo",
    role: "CTO at",
    company: "Etihad Rail",
  },
];

const clientLogos: HomeClientLogo[] = [
  { src: "/figma-home/clients/agappe.png", alt: "Agappe" },
  { src: "/figma-home/clients/middlesex-university-dubai.png", alt: "Middlesex University Dubai" },
  { src: "/figma-home/clients/joyalukkas.png", alt: "Joyalukkas" },
  { src: "/imgs/Safilo Group.png", alt: "Safilo" },
  { src: "/figma-home/clients/marriott.png", alt: "Marriott" },
  { src: "/figma-home/clients/landmark-group.png", alt: "Landmark Group" },
  { src: "/figma-home/clients/geojit.png", alt: "Geojit" },
  { src: "/figma-home/clients/alyasra-fashion.png", alt: "Alyasra Fashion" },
  { src: "/figma-home/clients/al-qatami-group.png", alt: "Al Qatami Group" },
  { src: "/figma-home/clients/etihad-rail.png", alt: "Etihad Rail" },
  { src: "/figma-home/clients/synthite.png", alt: "Synthite" },
  { src: "/figma-home/clients/agappe-new.png", alt: "Agappe" },
  { src: "/figma-home/clients/middlesex-university-dubai-new.png", alt: "Middlesex University Dubai" },
  { src: "/figma-home/clients/joyalukkas-new.png", alt: "Joyalukkas" },
  { src: "/figma-home/clients/marriott-new.png", alt: "Marriott" },
];

export default function AboutUsPage() {
  return (
    <main className={styles.page}>
      <DigitalExperienceBanner
        title="About Us"
        subtitle="Digital Experiences That Inspire and Perform"
        className={bannerStyles.tunedBanner}
        backgroundImage={{
          src: aboutUsImg1.src,
          alt: "",
        }}
      />

      <section className={styles.storySection} aria-labelledby="about-story-title">
        <div className={styles.storyInner}>
          <h2 id="about-story-title" className={styles.storyTitle}>
            Our Story
          </h2>
          <p className={styles.storyLead}>
            We create digital experiences, products and systems that move businesses forward.
          </p>
          <p className={styles.storyBody}>
            CWIT is a multidisciplinary digital company combining strategy, design, technology
            and artificial intelligence to help businesses launch, grow and operate more
            effectively.
          </p>
        </div>

        <div className={styles.visionMission}>
          <div className={styles.vision}>
            <h3 className={styles.splitTitle}>Our Vision</h3>
            <p className={styles.splitText}>
              Shape future to grow businesses through connected, meaningful and intelligent
              digital experiences.
            </p>
          </div>
          <div className={styles.mission}>
            <h3 className={styles.splitTitle}>Our Mission</h3>
            <p className={styles.splitText}>
              Shape future to grow businesses through connected, meaningful and intelligent
              digital experiences.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.showcaseWrap}>
        <Showcase
          figmaLayout
          cards={showcaseCards}
          logoImageSrc={cwitLogoImg1.src}
        />
      </div>

      <section className={styles.principles} aria-labelledby="about-principles-title">
        <div className={styles.principlesInner}>
          <div className={styles.principlesSticky}>
            <h2 id="about-principles-title" className={styles.principlesTitle}>
              The Principles Behind Our Work.
            </h2>
          </div>
          <div className={styles.principlesList}>
            {principles.map((principle) => (
              <article key={principle.title} className={styles.principleCard}>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.proofSection} aria-label="Testimonials and client logos">
        <div className={styles.testimonialBand}>
          <FigmaHomeTestimonials testimonials={testimonialItems} />
        </div>

        <div className={styles.logoGridSection} aria-label="Client logos">
          <div className={styles.logoGrid}>
            {clientLogos.map((logo, index) => (
              <div key={`${logo.alt}-${index}`} className={styles.logoItem}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={190}
                  height={100}
                  loading="eager"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
