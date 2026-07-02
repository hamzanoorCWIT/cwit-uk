import styles from "./FigmaHomeOffers.module.css";

const clientLogos = [
  { src: "/figma-home/clients/marriott.png", alt: "Marriott" },
  { src: "/figma-home/clients/joyalukkas.png", alt: "Joyalukkas" },
  { src: "/figma-home/clients/synthite.png", alt: "Synthite" },
  { src: "/figma-home/clients/alyasra-fashion.png", alt: "Alyasra Fashion" },
  { src: "/figma-home/clients/geojit.png", alt: "Geojit" },
  { src: "/figma-home/clients/middlesex-university-dubai.png", alt: "Middlesex University Dubai" },
  { src: "/figma-home/clients/al-qatami-group.png", alt: "Al-Qatami Group" },
  { src: "/figma-home/clients/etihad-rail.png", alt: "Etihad Rail" },
  { src: "/figma-home/clients/agappe.png", alt: "Agappe" },
  { src: "/figma-home/clients/landmark-group.png", alt: "Landmark Group" },
];

const rowSplitIndex = Math.ceil(clientLogos.length / 2);
const topRowLogos = clientLogos.slice(0, rowSplitIndex);
const bottomRowLogos = clientLogos.slice(rowSplitIndex);

type Logo = (typeof clientLogos)[number];

function ClientLogoSet({
  logos,
  suffix,
  hidden = false,
}: {
  logos: Logo[];
  suffix: string;
  hidden?: boolean;
}) {
  return (
    <div className={styles.clientLogosSet} aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <div key={`${logo.alt}-${suffix}`} className={styles.clientLogoItem}>
          <img
            className={styles.clientLogoImage}
            src={logo.src}
            alt={hidden ? "" : logo.alt}
            draggable={false}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      ))}
    </div>
  );
}

function ClientLogoRow({ logos }: { logos: Logo[] }) {
  if (!logos.length) return null;

  return (
    <div className={styles.clientLogosMarquee}>
      <div className={styles.clientLogosTrack}>
        <ClientLogoSet logos={logos} suffix="a" />
        <ClientLogoSet logos={logos} suffix="b" hidden />
      </div>
    </div>
  );
}

export default function FigmaHomeClientLogos() {
  return (
    <div className={styles.clientLogos} aria-label="Client logos">
      <div className={styles.clientLogosRows}>
        <ClientLogoRow logos={topRowLogos} />
        <ClientLogoRow logos={bottomRowLogos} />
      </div>
    </div>
  );
}
