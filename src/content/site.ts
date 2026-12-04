export type NavItem = { label: string; href: string };

export const site = {
  name: "Unionville",
  phaseMessage:
    "Registration is open for suite news and upcoming releases.",
  heroNote: "Steps from Main Street Unionville",
  heroHeadline: "Townhome Living in Markham's Coveted Neighborhoods",
  heroSubhead:
    "A collection of suites in the heart of Markham, with village streets, the GO station and everyday amenities close by.",
  ctaPrimary: "Register for updates",
  navCta: "Book an appointment",
  ctaSecondary: "View suites",
  nav: [
    { label: "Suites", href: "#collections" },
    { label: "Building", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Amenities", href: "#site-plan" },
    { label: "Location", href: "#location" },
  ] satisfies NavItem[],
  contact: {
    address: "The Unionville Condominium",
  },
  disclaimer: [
    "*Prices, specifications, incentives, suite availability and release dates are set by the vendor and subject to change without notice. Renderings and any illustrations are artist's concept only. Townhome sizes and prices follow the Spring 2026 collection and are subject to change. Amenity renderings follow the published collection and are subject to change. This is not an offering for sale; any such offering can only be made with a disclosure statement and agreement of purchase and sale. E. & O.E.",
    "© 2026 KW Living Realty Inc., Brokerage. All rights reserved. KW Living Realty Inc., Brokerage is an independent brokerage and does not represent the developer/builder. We represent buyers only. All pricing, renderings, incentives and project details are subject to change without notice. While we aim for accuracy, information is not guaranteed. Please contact the developer's sales team for the latest details.",
  ],
} as const;
