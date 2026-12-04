export const location = {
  title: "Kennedy Road & 16th Avenue",
  description:
    "Scenic parks, winding trails, grocery stores, restaurants, and excellent schools, in one of Markham's most coveted neighborhoods. At the corner of Kennedy Road and 16th Avenue, in the Angus Glen community.",
  mapTitle: "9332 Kennedy Road, Markham",
  travelChips: [
    { icon: "car", label: "Highways 404 & 407", value: "Easy access" },
    { icon: "shop", label: "Main Street Unionville", value: "Historic village" },
    { icon: "shop", label: "The Village Grocer", value: "A stroll away" },
    { icon: "shop", label: "Markville Mall", value: "Moments away" },
    { icon: "car", label: "Downtown Markham", value: "The city" },
    { icon: "car", label: "Angus Glen Golf Club", value: "Nearby fairways" },
  ],
  columns: [
    {
      title: "Nature",
      items: [
        "Toogood Pond",
        "Rouge Valley Trail",
        "Arthur Stollery Common",
        "Eleanor Casely Park",
        "Angus Glen Golf Club",
        "Upper Unionville Golf Club",
      ],
    },
    {
      title: "Grocery",
      items: [
        "Main Street Unionville",
        "The Village Grocer",
        "Markville Mall",
        "Stores, streetscapes, and restaurants",
      ],
    },
    {
      title: "Neighborhoods",
      items: [
        "Kennedy Road and 16th Avenue",
        "Angus Glen community",
        "Highways 404 and 407",
        "Downtown Markham",
        "A 100-acre park oasis",
      ],
    },
  ],
  mapEmbedUrl:
    "https://maps.google.com/maps?q=9332%20Kennedy%20Road%2C%20Markham%2C%20Ontario&z=15&output=embed",
} as const;
