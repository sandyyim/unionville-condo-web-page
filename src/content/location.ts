export const location = {
  title: "Close to the village",
  mapTitle: "Unionville approximate area map",
  travelChips: [
    { icon: "train", label: "Unionville GO Station", value: "Nearby" },
    { icon: "car", label: "Highway 407", value: "Nearby" },
    { icon: "car", label: "Highway 404", value: "Nearby" },
    { icon: "shop", label: "Main Street Unionville", value: "Walk" },
    { icon: "shop", label: "Downtown Markham", value: "Short drive" },
    { icon: "hospital", label: "Markham Stouffville Hospital", value: "Nearby" },
  ],
  columns: [
    {
      title: "Schools & learning",
      items: [
        "Unionville Public School",
        "Unionville High School",
        "Buttonville Public School",
        "Unionville Library",
        "Varley Art Gallery",
      ],
    },
    {
      title: "Village life",
      items: [
        "Main Street Unionville shops",
        "Toogood Pond",
        "Crosby Park",
        "Stiver Mill",
        "Cafés and restaurants along Main Street",
      ],
    },
    {
      title: "Getting around",
      items: [
        "Unionville GO Station",
        "Highway 407",
        "Highway 404",
        "Downtown Markham",
        "York Region transit",
      ],
    },
  ],
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Main%20Street%20Unionville%2C%20Markham%2C%20Ontario&z=14&output=embed",
} as const;
