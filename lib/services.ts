import { img } from "./images";

export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    slug: "new-builds",
    number: "01",
    title: "New Builds",
    short: "Considered new homes, built from the ground up with care at every stage.",
    description:
      "From groundworks to the final finishes, we build new homes that are robust, efficient and beautifully detailed. We work alongside your architect and engineers to turn approved drawings into a home made to last.",
    includes: [
      "Groundworks and foundations",
      "Structural shell and roofing",
      "First and second fix coordination",
      "Internal finishes and handover",
    ],
    image: img.modernNewBuild,
    alt: "Contemporary new-build house with timber cladding and large glazing",
  },
  {
    slug: "extensions",
    number: "02",
    title: "Property Extensions",
    short: "Single and double-storey extensions that add light, space and value.",
    description:
      "A well-planned extension can change the way a home works. We build rear, side-return, wraparound and two-storey extensions that sit naturally with the original property, inside and out.",
    includes: [
      "Single and double-storey extensions",
      "Side-return and wraparound extensions",
      "Open-plan kitchen and living spaces",
      "Glazing, roof lights and bi-fold doors",
    ],
    image: img.gardenExtension,
    alt: "Modern rear house extension opening onto a landscaped garden",
  },
  {
    slug: "renovations",
    number: "03",
    title: "Property Renovations",
    short: "Complete refurbishments that respect character and modernise comfort.",
    description:
      "Whether it is a period property or a tired family home, we carry out complete renovations and refurbishments, from structural alterations and re-roofing to new layouts and finishes.",
    includes: [
      "Whole-house refurbishments",
      "Structural alterations and knock-throughs",
      "Roofing repairs and replacement",
      "Plastering, joinery and decoration",
    ],
    image: img.stoneCottage,
    alt: "Traditional British stone house with a well-kept front garden",
  },
  {
    slug: "conversions",
    number: "04",
    title: "Loft & Garage Conversions",
    short: "Unlock unused space with bright bedrooms, studies and living areas.",
    description:
      "Lofts and garages are often the most cost-effective way to add a room. We handle the structural work, insulation, staircases, dormers and finishes to create spaces that feel part of the original home.",
    includes: [
      "Dormer and roof-light loft conversions",
      "Garage-to-living conversions",
      "Staircases and structural steelwork",
      "Insulation and building-regulation detailing",
    ],
    image: img.loftBedroom,
    alt: "Bright converted bedroom with white walls and soft natural light",
  },
  {
    slug: "kitchens-bathrooms",
    number: "05",
    title: "Kitchen & Bathroom Installations",
    short: "Precise installations where finish and function matter most.",
    description:
      "Kitchens and bathrooms demand precision. We manage the preparation, plumbing and electrical coordination, tiling and fitting so the finished room looks immaculate and works for years.",
    includes: [
      "Full kitchen installations",
      "Bathroom and en-suite refits",
      "Tiling, worktops and joinery",
      "Plumbing and electrical coordination",
    ],
    image: img.oakKitchen,
    alt: "Contemporary kitchen with oak cabinetry, white island and pendant lights",
  },
  {
    slug: "maintenance",
    number: "06",
    title: "Property Maintenance",
    short: "Dependable repairs and upkeep to protect your home's condition.",
    description:
      "From roofing repairs to joinery and general building work, we provide reliable maintenance that keeps your property safe, weather-tight and looking its best — including landscaping and external works.",
    includes: [
      "General building repairs",
      "Roofing maintenance",
      "Carpentry and joinery",
      "Landscaping and external works",
    ],
    image: img.joinery,
    alt: "Carpenter cutting timber on a workbench with power tools",
  },
];
