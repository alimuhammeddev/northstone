import { img } from "./images";

/**
 * DEMONSTRATION CONTENT.
 * These projects are illustrative case studies written for the redesign
 * concept. They are not real Northstone Construction projects and use stock
 * photography. Replace with approved project information before launch.
 */

export const projectCategories = [
  "Residential Extensions",
  "Home Renovations",
  "New Builds",
  "Interior Transformations",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  summary: string;
  year: string;
  duration: string;
  hero: string;
  heroAlt: string;
  overview: string;
  scope: string[];
  challenges: { challenge: string; solution: string }[];
  outcome: string;
  gallery: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "garden-room-extension",
    title: "The Garden Room",
    category: "Residential Extensions",
    location: "Islington, London (example)",
    summary:
      "A full-width rear extension creating an open kitchen, dining and family space that opens onto the garden.",
    year: "Sample",
    duration: "16 weeks (example)",
    hero: img.gardenExtension,
    heroAlt: "Rear extension with large glazing opening onto a lawn",
    overview:
      "This sample case study illustrates how a dated rear kitchen could be replaced with a generous, light-filled living space. The brief centred on connecting family life to the garden while keeping the character of the original house intact.",
    scope: [
      "Demolition of existing rear outrigger",
      "New foundations and steel frame",
      "Flat roof with roof lantern",
      "Full-width sliding glazing",
      "Underfloor heating and new kitchen installation",
    ],
    challenges: [
      {
        challenge: "Maintaining access to the rest of the house during works.",
        solution:
          "A temporary partition and phased programme kept the family living at home throughout the build.",
      },
      {
        challenge: "Creating a seamless threshold between inside and out.",
        solution:
          "Floor levels were carefully set so the internal finish runs flush to the external terrace.",
      },
    ],
    outcome:
      "A calm, open-plan room that floods the back of the house with daylight and turns the garden into an everyday part of the home.",
    gallery: [
      { src: img.openLiving, alt: "Open-plan living area with garden views" },
      { src: img.oakKitchen, alt: "Oak and white kitchen with island" },
      { src: img.livingWood, alt: "Living space with timber feature wall" },
    ],
  },
  {
    slug: "period-cottage-renovation",
    title: "Stonebrook Cottage",
    category: "Home Renovations",
    location: "Richmond, London (example)",
    summary:
      "A sympathetic whole-house renovation balancing period character with modern comfort.",
    year: "Sample",
    duration: "24 weeks (example)",
    hero: img.stoneCottage,
    heroAlt: "Stone cottage with steep roof and cottage garden",
    overview:
      "This sample case study shows how a period property could be renovated: repairing the historic fabric, improving thermal performance and reorganising the interior for modern living.",
    scope: [
      "Roof repairs and re-slating",
      "Damp remediation and lime plastering",
      "Reconfigured ground-floor layout",
      "New kitchen and bathrooms",
      "Joinery restoration and decoration",
    ],
    challenges: [
      {
        challenge: "Working with traditional solid-wall construction.",
        solution:
          "Breathable, lime-based materials were specified to manage moisture rather than trap it.",
      },
      {
        challenge: "Preserving original features during structural work.",
        solution:
          "Fireplaces, beams and joinery were recorded, protected and reinstated as part of the finish.",
      },
    ],
    outcome:
      "A warm, characterful home that keeps its history while performing like a modern house.",
    gallery: [
      { src: img.livingLounge, alt: "Comfortable living room with natural light" },
      { src: img.shakerKitchen, alt: "Bright shaker-style kitchen" },
      { src: img.bathroomLight, alt: "Light bathroom with freestanding bath" },
    ],
  },
  {
    slug: "contemporary-new-build",
    title: "Linden House",
    category: "New Builds",
    location: "Hampstead, London (example)",
    summary:
      "A contemporary family home combining render, timber cladding and expansive glazing.",
    year: "Sample",
    duration: "48 weeks (example)",
    hero: img.modernNewBuild,
    heroAlt: "Contemporary two-storey house with timber cladding",
    overview:
      "This sample case study illustrates a full new-build delivery, from groundworks through to handover, coordinating with the client's architect and structural engineer.",
    scope: [
      "Site preparation and groundworks",
      "Masonry and timber-frame structure",
      "Roofing and cladding",
      "Glazing package",
      "Complete internal fit-out",
    ],
    challenges: [
      {
        challenge: "A sloping plot with restricted access.",
        solution:
          "Deliveries were scheduled in tight windows and a retaining structure was built early to create a level working platform.",
      },
      {
        challenge: "Delivering crisp architectural detailing.",
        solution:
          "Shadow gaps, flush thresholds and concealed fixings were mocked up and agreed before installation.",
      },
    ],
    outcome:
      "A crisp, efficient family home with generous light and a strong connection to the landscape.",
    gallery: [
      { src: img.darkFacade, alt: "Dark architectural facade at dusk" },
      { src: img.glazedStair, alt: "Glazed stairwell with garden views" },
      { src: img.dining, alt: "Elegant dining room" },
    ],
  },
  {
    slug: "kitchen-living-transformation",
    title: "Kitchen & Living Remodel",
    category: "Interior Transformations",
    location: "Clapham, London (example)",
    summary:
      "A reconfigured ground floor creating a bright kitchen and relaxed living space.",
    year: "Sample",
    duration: "10 weeks (example)",
    hero: img.whiteKitchen,
    heroAlt: "White kitchen with island and pendant lights",
    overview:
      "This sample case study shows how removing an internal wall and rethinking circulation could turn separate, dark rooms into one sociable space.",
    scope: [
      "Removal of load-bearing wall with new steel",
      "New kitchen installation",
      "Electrical and lighting redesign",
      "Engineered timber flooring",
      "Decoration throughout",
    ],
    challenges: [
      {
        challenge: "Removing a load-bearing wall in an occupied home.",
        solution:
          "Temporary propping and a carefully sequenced programme kept disruption and dust to a minimum.",
      },
    ],
    outcome:
      "An open, practical heart of the home that works for everyday cooking and entertaining.",
    gallery: [
      { src: img.dining, alt: "Dining area with green chairs" },
      { src: img.calmLounge, alt: "Calm neutral lounge" },
      { src: img.bathroomDark, alt: "Contemporary bathroom with stone finishes" },
    ],
  },
  {
    slug: "timber-clad-extension",
    title: "The Timber Wing",
    category: "Residential Extensions",
    location: "Dulwich, London (example)",
    summary:
      "A two-storey side extension clad in timber, adding a study and principal bedroom suite.",
    year: "Sample",
    duration: "20 weeks (example)",
    hero: img.timberExtension,
    heroAlt: "Two-storey timber-clad extension beside a modern home",
    overview:
      "This sample case study illustrates a two-storey extension designed to contrast with, yet complement, the existing house.",
    scope: [
      "Two-storey side extension",
      "Timber cladding and render",
      "New principal bedroom and en-suite",
      "Ground-floor study",
    ],
    challenges: [
      {
        challenge: "Tying new structure into the existing house.",
        solution:
          "Movement joints and carefully detailed junctions ensured a weather-tight, durable connection.",
      },
    ],
    outcome:
      "A distinctive addition providing much-needed space without compromising the original home.",
    gallery: [
      { src: img.livingWood, alt: "Living room with timber accents" },
      { src: img.bathroomLight, alt: "Light en-suite bathroom" },
      { src: img.openLiving, alt: "Open living area" },
    ],
  },
  {
    slug: "family-home-new-build",
    title: "Ashcombe House",
    category: "New Builds",
    location: "Wimbledon, London (example)",
    summary:
      "A detached family home with vaulted spaces, warm materials and a large garden aspect.",
    year: "Sample",
    duration: "52 weeks (example)",
    hero: img.duskFamilyHome,
    heroAlt: "Detached family home with warm interior lighting at dusk",
    overview:
      "This sample case study illustrates the construction of a detached family home with traditional proportions and contemporary interiors.",
    scope: [
      "Groundworks and drainage",
      "Masonry and roof structure",
      "Vaulted ceilings and feature glazing",
      "Complete internal fit-out",
      "Hard landscaping",
    ],
    challenges: [
      {
        challenge: "Achieving large vaulted spans.",
        solution:
          "Engineered timber and steel were coordinated with the structural engineer to keep spaces open.",
      },
    ],
    outcome:
      "A generous, welcoming family home designed for decades of everyday life.",
    gallery: [
      { src: img.livingLounge, alt: "Spacious lounge" },
      { src: img.shakerKitchen, alt: "Family kitchen" },
      { src: img.calmLounge, alt: "Neutral living space" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
