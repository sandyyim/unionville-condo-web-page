import { faqItems } from "@/content/faq";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Faq.module.css";

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className="pad">
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title="Common questions" align="center" />
        <Reveal className={styles.accordion}>
          <Accordion
            items={faqItems.map((item, index) => ({
              id: `faq-${index}`,
              question: item.question,
              answer: item.answer,
            }))}
          />
        </Reveal>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </div>
    </section>
  );
}
