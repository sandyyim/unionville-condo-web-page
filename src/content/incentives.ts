type Point = {
  strong: string;
  before?: string;
  text?: string;
};

export const incentives = {
  whyHere: {
    badge: "Why the Unionville Condominium",
    title: "Connected to Everything",
    description: "Historic Main Street, with the city close by",
    points: [
      {
        strong: "Main Street Unionville",
        text: " shops, dining and the library a short walk away",
      },
      {
        strong: "Elite Education Options",
        text: " for your children",
      },
      {
        before: "Highway ",
        strong: "404 and 407",
        text: " nearby",
      },
      {
        strong: "Angus Glen Golf Club & Community Centre",
        text: " for active lifestyle",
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
