type Point = {
  strong: string;
  before?: string;
  text?: string;
};

export const incentives = {
  whyHere: {
    badge: "Why Unionville",
    title: "A Village Address",
    description: "Historic Main Street, with the city close by",
    points: [
      {
        strong: "Main Street Unionville",
        text: " shops, dining and the library a short walk away",
      },
      {
        strong: "Unionville GO",
        text: " on the Stouffville line",
      },
      {
        before: "Highway ",
        strong: "407 and 404",
        text: " nearby",
      },
      {
        strong: "Toogood Pond",
        text: " and village parks for everyday walks",
      },
    ] satisfies Point[],
  },
  earlyAccess: {
    badge: "Early access",
    title: "Register With Us",
    description: "No obligation — updates as suites are released",
    points: [
      { strong: "First look", text: " at floor plans and pricing" },
      { strong: "Priority suite selection", text: " before public launch" },
      {
        before: "Choose from ",
        strong: "one, two and three bedrooms",
      },
      { strong: "Pricing", text: " to be confirmed at release" },
    ] satisfies Point[],
  },
  finePrint:
    "Renderings on this page are placeholders. Suite sizes, pricing and specifications are subject to change without notice. E.&O.E.",
};
