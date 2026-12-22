"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { PackagesContent, PackagesDetailsContent } from "@/app/lib/packages-schema";
import { CONTACT_FORM_FIELD_LIMITS as limits } from "@/app/lib/contact-form-config";
import styles from "./packages.module.css";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* Same motion language as the rest of the site: headings rise 50px (power3.out, 1s),
 * copy and items rise 30px (power2.out, 0.8s) with a short stagger, each section starts
 * at "top 80%" and reverses when scrolled back above it. Skipped for reduced motion. */
function usePageAnimations(scope: React.RefObject<HTMLElement | null>) {
  useIsomorphicLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = root.querySelector<HTMLElement>("[data-anim-hero]");
      if (hero) {
        const intro = gsap.timeline({ delay: 0.15 });
        intro.fromTo(hero.querySelectorAll("[data-anim-hero-line]"), { y: 0, opacity: 0, scale: 0.9 }, { opacity: 0.22, scale: 1, duration: 1.6, ease: "power2.out" }, 0)
          .fromTo(hero.querySelectorAll("[data-anim-text]"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12 }, 0)
          .fromTo(hero.querySelectorAll("[data-anim-item]"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", stagger: 0.08, clearProps: "transform" }, "-=0.6");
      }
      root.querySelectorAll<HTMLElement>("[data-anim-section]").forEach(section => {
        const heading = section.querySelectorAll("[data-anim-intro] > *");
        const items = section.querySelectorAll("[data-anim-item]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: "top 80%", toggleActions: "play none none reverse" } });
        if (heading.length) tl.fromTo(heading, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12 });
        // clearProps hands transforms back to CSS so card hover effects keep working.
        if (items.length) tl.fromTo(items, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", stagger: 0.1, clearProps: "transform" }, heading.length ? "-=0.6" : 0);
      });
    });
    return () => media.revert();
  }, []);
}

/** CMS image URL for a CSS background: http(s) only; URL.href percent-encodes quotes so it cannot break out of url(""). */
function imageUrl(value: string) {
  if (!value) return "";
  try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : ""; } catch { return ""; }
}
function lines(value: string) { return value.split(/\r?\n/).map(line => line.trim()).filter(Boolean); }
function safeLink(value: string) {
  if (/^\/(?![\/\\])/.test(value) && !/[\\\x00-\x20]/.test(value)) return value;
  try { const url = new URL(value); if (["https:", "http:"].includes(url.protocol)) return url.href; } catch { /* Invalid CMS link. */ }
  return "#";
}

// Icon names match the choices of the ACF "Icon" select fields.
const ICONS: Record<string, string> = {
  diamond: "m12 3 9 9-9 9-9-9Z M8 12h8 M12 8v8",
  mobile: "M7 3h10v18H7Z M10 17h4",
  checklist: "M4 5h16 M4 12h10 M4 19h7 M16 16l3 3 3-6",
  pie: "M21 12a9 9 0 1 1-9-9 M12 3v9h9 M5 5l14 14",
  document: "M5 3h14v18H5Z M8 8h8 M8 12h8 M8 16h5",
  bars: "M4 20V10h4v10 M10 20V6h4v14 M16 20V2h4v18",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18Z M3 12h18 M12 3c3.5 3.5 3.5 14.5 0 18 M12 3c-3.5 3.5-3.5 14.5 0 18",
  chat: "M4 5h16v11H10l-6 4Z M8 9h8 M8 12h5",
  shield: "M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6Z M9 12l2 2 4-4",
  rocket: "M14 4c3-1 5-1 6 0 1 1 1 3 0 6l-7 7-6-6Z M7 11l-3 1-1 3 4-1 M13 17l-1 3-3 1 1-4 M15 9h.01",
  pen: "M4 20l4-1L19 8l-3-3L5 16Z M14 7l3 3",
};
const ICON_ORDER = ["diamond", "mobile", "checklist", "pie", "document", "bars"];

function Icon({ name, index = 0 }: { name?: string; index?: number }) {
  if (name === "none") return null;
  const path = ICONS[name ?? ""] ?? ICONS[ICON_ORDER[index % ICON_ORDER.length]];
  return <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#pkg-gradient-icon)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
}
function Check() {
  return <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4 10 4 4 8-8" stroke="url(#pkg-gradient-check)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
// Comparison cells: one line per plan. Editors may type Yes/No in any case or any dash.
type Cell = { kind: "yes" | "no" | "text"; text: string };
function comparisonCells(values: string, count: number): Cell[] {
  const cells = values.split(/\r?\n/).map(line => line.trim());
  return Array.from({ length: count }, (_, index) => {
    const text = cells[index] ?? "";
    if (/^(yes|y|true|included|\u2713|\u2714)$/i.test(text)) return { kind: "yes", text };
    if (!text || /^(no|n|false|x|\u2717|-|\u2013|\u2014)$/i.test(text)) return { kind: "no", text };
    return { kind: "text", text };
  });
}

type FieldName = "fullName" | "company" | "email" | "phone" | "package" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
const FIELD_ORDER: FieldName[] = ["fullName", "company", "email", "phone", "package", "message"];

function validateEnquiry(value: (key: string) => string): FieldErrors {
  const errors: FieldErrors = {};
  const name = value("fullName"), company = value("company"), email = value("email"), phone = value("phone"), message = value("message");
  if (!name) errors.fullName = "Name is required";
  else if (name.length < 2) errors.fullName = "Please enter your full name";
  if (!company) errors.company = "Company is required";
  if (!email) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email";
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7 || phone.replace(/\D/g, "").length > 15)) errors.phone = "Please enter a valid phone number";
  if (!value("package")) errors.package = "Please select a package";
  if (!message) errors.message = "Message is required";
  else if (message.length < 10) errors.message = "Please tell us a little more (at least 10 characters)";
  return errors;
}

function FieldError({ name, errors }: { name: FieldName; errors: FieldErrors }) {
  return errors[name] ? <span id={`pkg-${name}-error`} className={styles.fieldError} role="alert">{errors[name]}</span> : null;
}

// Every text below comes from WordPress and is only rendered when it is filled in.
function Intro({ label, title, text }: { label: string; title: string; text?: string }) {
  if (!label && !title && !text) return null;
  return <div className={styles.intro} data-anim-intro>{label && <p className={styles.eyebrow}>{label}</p>}{title && <h2>{title}</h2>}{text && <p className={styles.lead}>{text}</p>}</div>;
}
const hasIntro = (group: { label: string; title: string; description: string }) => Boolean(group.label || group.title || group.description);

export const PACKAGES_DETAILS_PATH = "/packages/details";

export default function PackagesPage({ content, details, view = "main" }: { content: PackagesContent; details: PackagesDetailsContent; view?: "main" | "details" }) {
  const isDetails = view === "details";
  const { hero, packages: packagesSection, comparison, faq, enquiry } = content;
  const { benefits: benefitsSection, process, custom } = details;
  const formCopy = enquiry.form;
  const plans = packagesSection.plans.filter(item => item.name);
  const planColumns = plans.length <= 4 ? plans.length : plans.length % 4 === 0 ? 4 : 3;
  const rows = comparison.rows.filter(row => row.feature);
  const benefits = benefitsSection.items.filter(item => item.title);
  const steps = process.items.filter(item => item.title);
  const faqs = faq.items.filter(item => item.question);
  const extras = lines(custom.extras);
  const heroHighlights = lines(hero.highlights);
  const nextSteps = lines(enquiry.points);
  // Everything on /packages/details comes from the separate "Packages Details Page" ACF group.
  const { banner: detailsBanner, information: detailsInfo, detailsButton } = details;
  const detailsCards = detailsInfo.items.filter(card => card.title);
  const showTable = plans.length > 0 && rows.length > 0;
  const [plan, setPlan] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ error: boolean; text: string } | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const planRef = useRef<HTMLSelectElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  usePageAnimations(pageRef);
  // Arriving from the details page (/packages?plan=…#package-enquiry): preselect that package and show the form.
  useEffect(() => {
    if (!status || status.error) return;
    const timer = window.setTimeout(() => setStatus(null), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (isDetails) return;
    const wanted = new URLSearchParams(window.location.search).get("plan");
    if (wanted && plans.some(item => item.name === wanted)) setPlan(wanted);
    if (window.location.hash === "#package-enquiry") {
      const timer = window.setTimeout(() => document.getElementById("package-enquiry")?.scrollIntoView({ behavior: "instant" }), 100);
      return () => window.clearTimeout(timer);
    }
    // Runs once on arrival; later CMS refreshes should not re-select or re-scroll.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const enquiryHref = "/packages#package-enquiry";
  function choose(value: string) {
    setPlan(value);
    setErrors(prev => ({ ...prev, package: undefined }));
    planRef.current?.focus({ preventScroll: true });
    document.getElementById("package-enquiry")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const value = (key: string) => String(values.get(key) ?? "").trim();
    const found = validateEnquiry(value);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find(key => found[key]);
    if (firstInvalid) {
      setStatus(null);
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }
    setBusy(true); setStatus(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: value("fullName"), company: value("company"), email: value("email"), phone: value("phone"), website: value("contact_check"), message: `Website packages enquiry\nPreferred package: ${plan}\nEstimated budget: ${value("budget") || "Not provided"}\n\n${value("message")}` }),
        signal: AbortSignal.timeout(30000),
      });
      const data = await response.json();
      if (!response.ok || data?.success !== true) throw new Error(formCopy.errorMessage);
      setStatus({ error: false, text: formCopy.successMessage });
      form.reset(); setPlan(""); setErrors({});
    } catch (error) {
      setStatus({ error: true, text: error instanceof Error && error.name !== "TimeoutError" ? formCopy.errorMessage : formCopy.timeoutMessage });
    } finally {
      const honeypot = form.elements.namedItem("contact_check");
      if (honeypot instanceof HTMLInputElement) honeypot.value = "";
      setBusy(false);
    }
  }
  function clearError(event: FormEvent<HTMLFormElement>) {
    const name = (event.target as HTMLInputElement).name as FieldName;
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  }
  function fieldProps(name: FieldName) {
    return { "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `pkg-${name}-error` : undefined, className: errors[name] ? styles.invalid : undefined };
  }
  const faqSection = (faqs.length > 0 || hasIntro(faq)) && <section className={`${styles.section} ${styles.light}`} data-anim-section><div className={`${styles.container} ${styles.faqGrid}`}><Intro label={faq.label} title={faq.title} text={faq.description} />{faqs.length > 0 && <div className={styles.faqs}>{faqs.map((item, index) => <details key={`${index}-${item.question}`} data-anim-item><summary>{item.question}<span aria-hidden="true">+</span></summary>{item.answer && <p>{item.answer}</p>}</details>)}</div>}</div></section>;
  return <main className={styles.page} ref={pageRef}>
    <svg width="0" height="0" className={styles.srOnly} aria-hidden="true" focusable="false"><defs>
      <linearGradient id="pkg-gradient-icon" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" stopColor="#0dfcc1" /><stop offset="0.5" stopColor="#ffffff" /><stop offset="1" stopColor="#758ef8" /></linearGradient>
      <linearGradient id="pkg-gradient-check" gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="16" y2="14"><stop offset="0" stopColor="#0dfcc1" /><stop offset="0.5" stopColor="#ffffff" /><stop offset="1" stopColor="#758ef8" /></linearGradient>
      <linearGradient id="pkg-gradient-icon-light" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22"><stop offset="0" stopColor="#00b894" /><stop offset="1" stopColor="#5b6ee8" /></linearGradient>
      <linearGradient id="pkg-gradient-check-light" gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="16" y2="14"><stop offset="0" stopColor="#00b894" /><stop offset="1" stopColor="#5b6ee8" /></linearGradient>
    </defs></svg>
    {isDetails ? <>
    <section className={`${styles.hero} ${styles.detailsHero}`} aria-labelledby="packages-title" data-anim-hero>
      <div className={styles.heroLines} aria-hidden="true" data-anim-hero-line><i /><i /><i /></div>
      <div className={styles.container}>
        {detailsBanner.label && <p className={styles.eyebrow} data-anim-text>{detailsBanner.label}</p>}
        {detailsBanner.title && <h1 id="packages-title" data-anim-text>{detailsBanner.title}</h1>}
        {detailsBanner.description && <p className={styles.heroCopy} data-anim-text>{detailsBanner.description}</p>}
        {(detailsBanner.backButton || detailsBanner.ctaButton) && <div className={styles.actions} data-anim-item>
          {detailsBanner.backButton && <Link className={styles.outline} href="/packages">{detailsBanner.backButton}</Link>}
          {detailsBanner.ctaButton && <Link className={styles.primary} href={enquiryHref}>{detailsBanner.ctaButton}</Link>}
        </div>}
      </div>
    </section>

    {(detailsCards.length > 0 || hasIntro(detailsInfo)) && <section className={`${styles.section} ${styles.comparison} ${styles.detailsInfo}`} data-anim-section>
      <div className={styles.container}><Intro label={detailsInfo.label} title={detailsInfo.title} text={detailsInfo.description} />{detailsCards.length > 0 && <div className={styles.infoGrid}>{detailsCards.map((card, index) => { const image = imageUrl(card.image.node.sourceUrl); return <article key={`${index}-${card.title}`} className={image ? styles.infoCardImage : undefined} style={image ? { "--card-image": `url("${image}")` } as CSSProperties : undefined} data-anim-item><h3>{card.title}</h3>{card.description && <p>{card.description}</p>}</article>; })}</div>}</div>
    </section>}

    {(benefits.length > 0 || hasIntro(benefitsSection)) && <section className={`${styles.section} ${styles.dark}`} data-anim-section><div className={styles.container}><Intro label={benefitsSection.label} title={benefitsSection.title} text={benefitsSection.description} />{benefits.length > 0 && <div className={styles.benefits}>{benefits.map(({title, description, icon}, index) => <article key={`${index}-${title}`} data-anim-item>{icon !== "none" && <div className={styles.iconBox}><Icon name={icon} index={index} /></div>}<h3>{title}</h3>{description && <p>{description}</p>}</article>)}</div>}</div></section>}

    {(steps.length > 0 || hasIntro(process)) && <section className={`${styles.section} ${styles.light}`} data-anim-section><div className={styles.container}><Intro label={process.label} title={process.title} text={process.description} />{steps.length > 0 && <div className={styles.steps}>{steps.map(({title, subtitle, description, number, icon}, index) => <article key={`${index}-${title}`} data-anim-item><div className={styles.stepNumber}><span>{number || String(index + 1).padStart(2, "0")}</span><Icon name={icon} index={index} /></div><h3>{title}</h3>{subtitle && <h4>{subtitle}</h4>}{description && <p>{description}</p>}</article>)}</div>}</div></section>}

    {(extras.length > 0 || custom.button || hasIntro(custom)) && <section className={`${styles.section} ${styles.custom}`} data-anim-section><div className={`${styles.container} ${styles.customGrid}`}><div><Intro label={custom.label} title={custom.title} text={custom.description} />{custom.button && <Link className={styles.primary} data-anim-item href={enquiryHref}>{custom.button}</Link>}</div>{extras.length > 0 && <ul className={styles.extras}>{extras.map(item => <li key={item} data-anim-item><Check />{item}</li>)}</ul>}</div></section>}

    {faqSection}
    </> : <>
    <section className={styles.hero} aria-labelledby="packages-title" data-anim-hero>
      <div className={styles.heroLines} aria-hidden="true" data-anim-hero-line><i /><i /><i /></div>
      <div className={styles.container}>
        {hero.label && <p className={styles.eyebrow} data-anim-text>{hero.label}</p>}
        <h1 id="packages-title" data-anim-text>{hero.title}{hero.highlight && <><br /><span>{hero.highlight}</span></>}</h1>
        {hero.description && <p className={styles.heroCopy} data-anim-text>{hero.description}</p>}
        {(hero.primaryButton || hero.secondaryButton) && <div className={styles.actions} data-anim-item>
          {hero.primaryButton && plans.length > 0 && <a className={styles.primary} href="#plans">{hero.primaryButton}</a>}
          {hero.secondaryButton && <button className={styles.outline} onClick={() => choose("")}>{hero.secondaryButton}</button>}
        </div>}
        {heroHighlights.length > 0 && <div className={styles.highlights}>{heroHighlights.map(item => <span key={item} data-anim-item><Check />{item}</span>)}</div>}
      </div>
    </section>

    {(plans.length > 0 || hasIntro(packagesSection)) && <section id="plans" className={`${styles.section} ${styles.light}`} data-anim-section>
      <div className={styles.container}>
        <Intro label={packagesSection.label} title={packagesSection.title} text={packagesSection.description} />
        {plans.length > 0 && <div className={styles.pricing} style={{ "--plan-cols": Math.max(planColumns, 1) } as CSSProperties}>{plans.map((item, index) => { const features = lines(item.features); return <article className={`${styles.card} ${item.featured ? styles.featured : ""}`} key={`${index}-${item.name}`} data-anim-item>
          <div className={styles.cardTop}><span className={styles.planName}>{item.name}</span><Icon name={item.icon} index={index} /></div>
          {item.label && <h3>{item.label}</h3>}
          {item.price && <div className={styles.price}>{packagesSection.fromLabel && <span>{packagesSection.fromLabel}</span>}{item.price}</div>}
          {item.bestFor && <p className={styles.bestFor}>{item.bestFor}</p>}
          {item.description && <p className={styles.cardDescription}>{item.description}</p>}
          {packagesSection.includedLabel && features.length > 0 && <h4>{packagesSection.includedLabel}</h4>}
          {features.length > 0 && <ul>{features.map(feature => <li key={feature}><Check /><span>{feature}</span></li>)}</ul>}
          {item.button && <button className={styles.planButton} onClick={() => choose(item.name)}>{item.button}</button>}
        </article>; })}</div>}
      </div>
    </section>}

    {(showTable || hasIntro(comparison) || comparison.note || detailsButton) && <section className={`${styles.section} ${styles.comparison}`} data-anim-section>
      <div className={styles.container}><Intro label={comparison.label} title={comparison.title} text={comparison.description} />
        {showTable && <>
          {comparison.hint && <p className={styles.tableHint} data-anim-item>{comparison.hint}</p>}
          <div className={styles.tableWrap} data-anim-item tabIndex={0} role="region" aria-label={comparison.caption || comparison.title || undefined} data-lenis-prevent>
            <table>{comparison.caption && <caption className={styles.srOnly}>{comparison.caption}</caption>}<thead><tr><th scope="col">{comparison.featureLabel}</th>{plans.map((item, index) => <th scope="col" key={`${index}-${item.name}`}>{item.name}{item.price && <span>{[packagesSection.fromLabel, item.price].filter(Boolean).join(" ")}</span>}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={`${rowIndex}-${row.feature}`}><th scope="row">{row.feature}</th>{comparisonCells(row.values, plans.length).map((cell, index) => <td key={index}>{cell.kind === "yes" ? <span className={styles.yes}><Check />{comparison.includedLabel && <span className={styles.srOnly}>{comparison.includedLabel}</span>}</span> : cell.kind === "no" ? <><span aria-hidden="true">—</span>{comparison.excludedLabel && <span className={styles.srOnly}>{comparison.excludedLabel}</span>}</> : cell.text}</td>)}</tr>)}</tbody></table>
          </div>
        </>}
        {comparison.note && <p className={styles.tableNote} data-anim-item>{comparison.note}</p>}
        {detailsButton && <div className={styles.moreDetails} data-anim-item><Link className={styles.outline} href={PACKAGES_DETAILS_PATH}>{detailsButton} <span aria-hidden="true">→</span></Link></div>}
      </div>
    </section>}

    {faqSection}

    <section id="package-enquiry" className={`${styles.section} ${styles.dark}`} data-anim-section><div className={`${styles.container} ${styles.enquiryGrid}`}><div className={styles.enquiryAside}><Intro label={enquiry.label} title={enquiry.title} text={enquiry.description} />
        {nextSteps.length > 0 && <div className={styles.nextSteps}>{enquiry.pointsTitle && <h3>{enquiry.pointsTitle}</h3>}<ol>{nextSteps.map((step, index) => <li key={`${index}-${step}`} data-anim-item><span className={styles.stepDot} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol></div>}
        {enquiry.accent && <div className={styles.enquiryAccent} aria-hidden="true" data-anim-item><span style={{ whiteSpace: "pre-line" }}>{enquiry.accent}</span><Icon name={enquiry.accentIcon} index={5} /></div>}
      </div>
      <form className={styles.form} data-anim-item onSubmit={submit} onInput={clearError} noValidate aria-label={formCopy.formLabel || undefined} aria-busy={busy}>
        <div className={styles.formGrid}>
          <label>{formCopy.fullName}<input name="fullName" autoComplete="name" required maxLength={limits.fullName} {...fieldProps("fullName")} /><FieldError name="fullName" errors={errors} /></label>
          <label>{formCopy.company}<input name="company" autoComplete="organization" required maxLength={limits.company} {...fieldProps("company")} /><FieldError name="company" errors={errors} /></label>
          <label>{formCopy.email}<input name="email" type="email" autoComplete="email" required maxLength={limits.email} {...fieldProps("email")} /><FieldError name="email" errors={errors} /></label>
          <label>{formCopy.phone}{formCopy.optionalLabel && <> <span>{formCopy.optionalLabel}</span></>}<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={limits.phone} onChange={event => { const input = event.currentTarget; const clean = input.value.replace(/[^\d\s()+.-]/g, ""); if (clean !== input.value) input.value = clean; }} {...fieldProps("phone")} /><FieldError name="phone" errors={errors} /></label>
          <label className={styles.fullWidth}>{formCopy.packageLabel}<select name="package" ref={planRef} value={plan} required onChange={event => setPlan(event.target.value)} {...fieldProps("package")}><option value="" disabled>Select a package</option>{plans.map((item, index) => <option key={`${index}-${item.name}`} value={item.name}>{[item.name, item.price && [packagesSection.fromLabel, item.price].filter(Boolean).join(" ")].filter(Boolean).join(" — ")}</option>)}</select><FieldError name="package" errors={errors} /></label>
          <label className={styles.fullWidth}>{formCopy.budget}{formCopy.optionalLabel && <> <span>{formCopy.optionalLabel}</span></>}<input name="budget" placeholder={formCopy.budgetPlaceholder || undefined} maxLength={80} /></label>
          <label className={styles.fullWidth}>{formCopy.message}<textarea name="message" rows={4} required maxLength={limits.message - 300} {...fieldProps("message")} /><FieldError name="message" errors={errors} /></label>
        </div>
        <div className={styles.honeypot} aria-hidden="true"><label>{formCopy.honeypotLabel}<input name="contact_check" hidden aria-hidden="true" tabIndex={-1} autoComplete="off" /></label></div>
        {(formCopy.privacyBefore || formCopy.privacyText || formCopy.privacyAfter) && <p className={styles.privacy}>{formCopy.privacyBefore}{formCopy.privacyText && <> <Link href={safeLink(formCopy.privacyUrl)}>{formCopy.privacyText}</Link></>}{formCopy.privacyAfter && <> {formCopy.privacyAfter}</>}</p>}
        <button className={styles.primary} type="submit" disabled={busy}>{busy ? formCopy.sendingText || formCopy.submitButton : formCopy.submitButton}</button>
        <div aria-live="polite" aria-atomic="true">{status?.text && <p className={status.error ? styles.error : styles.success} role={status.error ? "alert" : "status"}>{status.text}</p>}</div>
      </form>
    </div></section>
    </>}
  </main>;
}
