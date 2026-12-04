export type Amenity = {
  id: string;
  name: string;
  image: string;
  alt: string;
  description: string;
};

export type AmenityLevel = {
  id: string;
  label: string;
  items: Amenity[];
};

export const amenities = {
  eyebrow: "Amenities",
  title: "All-Season Amenities",
  description: "Unlike any other experience in the City",
  levels: [
    {
      id: "one",
      label: "Level One",
      items: [
        {
          id: "arrival",
          name: "Arrival",
          image: "/images/amenities/lobby-a.jpg",
          alt: "Evening arrival at The Unionville, with the Grand Lobby visible through the glass entrance",
          description:
            "Residents and guests are welcomed at the Grand Lobby, with a 24/7 concierge.",
        },
      ],
    },
    {
      id: "two",
      label: "Level Two",
      items: [
        {
          id: "kids-club",
          name: "STEAM Kids Club",
          image: "/images/amenities/kids-club.jpg",
          alt: "STEAM Kids Club with a playroom, art tables and a glass-walled study space",
          description:
            "A colourful club with Montessori-inspired play areas, study zones and art corners.",
        },
      ],
    },
    {
      id: "three",
      label: "Level Three",
      items: [
        {
          id: "workspace",
          name: "Aspire Workspace",
          image: "/images/amenities/workspace.jpg",
          alt: "Aspire Workspace lounge with tables, a banquette and a glass writing wall",
          description: "A contemporary room for working or studying away from home.",
        },
      ],
    },
    {
      id: "five",
      label: "Level Five",
      items: [
        {
          id: "sanctuary",
          name: "Sanctuary",
          image: "/images/amenities/sanctuary.jpg",
          alt: "Sanctuary game room with a pool table",
          description:
            "Billiards, mah-jong, shuffleboard, arcade games, chess and gaming consoles.",
        },
        {
          id: "music",
          name: "Music Studio",
          image: "/images/amenities/music.jpg",
          alt: "Music studio with natural light",
          description:
            "An acoustically engineered studio in natural light, for playing and private music tutoring.",
        },
        {
          id: "golf",
          name: "Tee Time Virtual Golf",
          image: "/images/amenities/golf.jpg",
          alt: "Virtual golf room with a simulator and lounge seating",
          description: "A golf simulator for practice and winter rounds, with lounge seating.",
        },
        {
          id: "gym",
          name: "Summit Gym",
          image: "/images/amenities/gym.jpg",
          alt: "Summit Gym and yoga studio",
          description: "Gym and yoga space planned with a private trainer and yoga coach.",
        },
        {
          id: "club",
          name: "High Point Club",
          image: "/images/amenities/party.jpg",
          alt: "High Point Club party lounge with dining and an open kitchen",
          description:
            "A party lounge with wraparound windows, an open kitchen and flexible dining.",
        },
        {
          id: "rooftop",
          name: "Rooftop Terrace",
          image: "/images/amenities/rooftop.jpg",
          alt: "Rooftop terrace with gardens, barbecues and patio seating",
          description:
            "Raised-bed gardens, chef-grade barbecues and patio seating, with views over the neighbourhood.",
        },
      ],
    },
  ] satisfies AmenityLevel[],
  note: "Amenity names, finishes and layouts follow the published collection and are subject to change. E. & O.E.",
} as const;
