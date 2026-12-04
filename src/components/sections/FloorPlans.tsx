import levels from "@/content/floorLevels.json";
import { floorPlans } from "@/content/plans";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Tabs } from "@/components/ui/Tabs";
import { PlanBoard } from "./PlanBoard";

const featuredIds = ["two-bed", "three-bed"] as const;

const featured = featuredIds.flatMap((id) => {
  const plan = floorPlans.find((item) => item.id === id);
  const level = levels[id];
  if (!plan || !level) return [];
  return [{ plan, label: level.model }];
});

const house = featured[0]?.plan;

export function FloorPlans() {
  return (
    <section id="floor-plans" className="pad sectionAlt">
      <div className="wrap">
        <SectionHead
          eyebrow="Floor plans"
          title="Suites from one to three bedrooms"
          description="Sizes are placeholders and subject to change. Replace these sheets with the vendor’s floor plans."
        />
        <Reveal>
          <Tabs
            defaultId={featured[0]?.plan.id}
            items={featured.map(({ plan, label }) => ({
              id: plan.id,
              label,
              content: (
                <PlanBoard
                  key={plan.id}
                  collectionId={plan.id}
                  summary=""
                  image={house?.image ?? plan.image}
                  imageAlt={house?.imageAlt ?? plan.imageAlt}
                  imageWidth={house?.width ?? plan.width}
                  imageHeight={house?.height ?? plan.height}
                  models={plan.models}
                />
              ),
            }))}
            link={{ href: "#register", label: "Explore other models" }}
          />
        </Reveal>
      </div>
    </section>
  );
}
