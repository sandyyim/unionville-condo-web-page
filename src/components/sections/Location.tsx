import { location } from "@/content/location";
import { Chip } from "@/components/ui/Chip";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Location.module.css";

export function Location() {
  return (
    <section id="location" className="pad sectionAlt">
      <div className="wrap">
        <SectionHead
          eyebrow="Location"
          title={location.title}
          description={location.description}
        />
        <div className={styles.chips}>
          {location.travelChips.map((chip) => (
            <Chip key={chip.label} icon={chip.icon} label={chip.label} value={chip.value} />
          ))}
        </div>
        <div className={styles.columns}>
          {location.columns.map((column) => (
            <Reveal key={column.title} className={styles.column}>
              <h3 className={styles.columnTitle}>{column.title}</h3>
              <ul>
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.mapWrap}>
          <iframe
            title={location.mapTitle}
            src={location.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={styles.map}
          />
        </Reveal>
      </div>
    </section>
  );
}
