export type SitePlan = {
  id: "podium" | "typical" | "penthouse";
  name: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  note: string;
  gated?: {
    message: string;
    cta: string;
    href: string;
  };
};

export const sitePlans = {
  eyebrow: "Floor plates",
  title: "How the building is organized",
  description:
    "Placeholder plates for the podium, a typical residential floor and the penthouse level. Replace these drawings with the vendor’s plans.",
  plans: [
    {
      id: "podium",
      name: "Podium",
      image: "/images/plates/podium.png",
      width: 1120,
      height: 720,
      alt: "Placeholder podium floor plate with lobby, amenity and retail.",
      note: "Lobby, amenity and street-level space. Layout is a placeholder.",
    },
    {
      id: "typical",
      name: "Typical floor",
      image: "/images/plates/typical.png",
      width: 1120,
      height: 720,
      alt: "Placeholder typical residential floor plate.",
      note: "A typical residential floor with one-, two- and three-bedroom suites around a central core.",
      gated: {
        message: "Ask for the current typical-floor plate.",
        cta: "Book an appointment",
        href: "#register",
      },
    },
    {
      id: "penthouse",
      name: "Penthouse",
      image: "/images/plates/penthouse.png",
      width: 1120,
      height: 720,
      alt: "Placeholder penthouse floor plate.",
      note: "Larger suites and terrace space on the top level. Layout is a placeholder.",
    },
  ] satisfies SitePlan[],
  note: "Floor plates are placeholders. Suite lines, core location and availability are set by the vendor and subject to change. E. & O.E.",
} as const;
