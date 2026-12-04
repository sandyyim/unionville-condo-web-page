export type NavItem = { label: string; href: string };

export const site = {
  name: "Unionville",
  phaseMessage:
    "Registration is open for suite news and upcoming releases.",
  heroNote: "Steps from Main Street Unionville",
  heroHeadline: "Condominium Living in Historic Unionville",
  heroSubhead:
    "A collection of suites in the heart of Unionville, with village streets, the GO station and everyday amenities close by.",
  ctaPrimary: "Register for updates",
  navCta: "Book an appointment",
  ctaSecondary: "View suites",
  nav: [
    { label: "Suites", href: "#collections" },
    { label: "Deposits", href: "#deposits" },
    { label: "Building", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Floor plates", href: "#site-plan" },
    { label: "Location", href: "#location" },
  ] satisfies NavItem[],
  contact: {
    address: "Main Street Unionville, Markham, Ontario",
  },
  disclaimer: [
    "*Prices, specifications, incentives, suite availability and release dates are set by the vendor and subject to change without notice. Renderings and any illustrations are artist's concept only. Suite sizes, deposit figures and floor plates on this page are placeholders until the vendor publishes final materials. This is not an offering for sale; any such offering can only be made with a disclosure statement and agreement of purchase and sale. E. & O.E.",
    "© 2026 KW Living Realty Inc., Brokerage. All rights reserved. KW Living Realty Inc., Brokerage is an independent brokerage and does not represent the developer/builder. We represent buyers only. All pricing, renderings, incentives and project details are subject to change without notice. While we aim for accuracy, information is not guaranteed. Please contact the developer's sales team for the latest details.",
  ],
} as const;
