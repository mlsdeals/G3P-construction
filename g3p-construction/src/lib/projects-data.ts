// G3P project portfolio. Addresses were supplied by the G3P team for use on
// this site. Copy is limited to what is known (location and project type) plus
// how G3P approaches that type of work. Do not add scope details, dates, or
// figures until they are confirmed; set scopeConfirmed to true when they are.

export type BeforeAfterPair = {
  id: string;
  label: string;
  beforeImage: string;
  afterImage: string;
};

export type Project = {
  slug: string;
  address: string;
  city: string;
  projectType: string;
  serviceSlug: string;
  /** Lead paragraph; also used as the page's meta description. */
  summary: string;
  /** Second paragraph on the project page. */
  detail: string;
  scopeConfirmed: boolean;
  /** Real finished listing photo used on cards, the homepage dossier, and the project page. */
  heroImage: string;
  /** Real finished photos for the project page gallery, in order: kitchen, primary bath, backyard/pool, extras. */
  galleryImages: string[];
  /** Room-matched pre-renovation and finished photos. Omit when no "before" photos exist. */
  beforeAfter?: BeforeAfterPair[];
};

export const projects: Project[] = [
  {
    slug: "morning-grove",
    heroImage: "/images/projects/morning-grove/hero.webp",
    galleryImages: ["/images/projects/morning-grove/01.webp", "/images/projects/morning-grove/02.webp", "/images/projects/morning-grove/03.webp", "/images/projects/morning-grove/04.webp", "/images/projects/morning-grove/05.webp"],
    beforeAfter: [
      { id: "backyard", label: "Backyard & Pool", beforeImage: "/images/projects/morning-grove/before/backyard.webp", afterImage: "/images/projects/morning-grove/after/backyard.webp" },
      { id: "living-room", label: "Living Room", beforeImage: "/images/projects/morning-grove/before/living-room.webp", afterImage: "/images/projects/morning-grove/after/living-room.webp" },
    ],
    address: "11527 Morning Grove",
    city: "Las Vegas, NV",
    projectType: "Investment Property Renovation",
    serviceSlug: "investment-property-renovation-las-vegas",
    summary:
      "11527 Morning Grove is a G3P investment property renovation in Las Vegas, where the plan starts with the exit and works backward to the scope.",
    detail:
      "Buyers and renters notice condition first. That's why we help investors decide early which improvements will carry the most weight, then put those decisions in writing before construction begins.",
    scopeConfirmed: false,
  },
  {
    slug: "alcova-ridge",
    heroImage: "/images/projects/alcova-ridge/hero.webp",
    galleryImages: ["/images/projects/alcova-ridge/01.webp", "/images/projects/alcova-ridge/02.webp", "/images/projects/alcova-ridge/03.webp", "/images/projects/alcova-ridge/04.webp", "/images/projects/alcova-ridge/05.webp"],
    beforeAfter: [
      { id: "front-exterior", label: "Front Exterior", beforeImage: "/images/projects/alcova-ridge/before/front-exterior.webp", afterImage: "/images/projects/alcova-ridge/after/front-exterior.webp" },
      { id: "kitchen", label: "Kitchen", beforeImage: "/images/projects/alcova-ridge/before/kitchen.webp", afterImage: "/images/projects/alcova-ridge/after/kitchen.webp" },
      { id: "backyard", label: "Backyard & Pool", beforeImage: "/images/projects/alcova-ridge/before/backyard.webp", afterImage: "/images/projects/alcova-ridge/after/backyard.webp" },
      { id: "living-room", label: "Living Room", beforeImage: "/images/projects/alcova-ridge/before/living-room.webp", afterImage: "/images/projects/alcova-ridge/after/living-room.webp" },
    ],
    address: "1995 Alcova Ridge Dr",
    city: "Las Vegas, NV",
    projectType: "Investment Property Renovation",
    serviceSlug: "investment-property-renovation-las-vegas",
    summary:
      "1995 Alcova Ridge Dr is part of G3P's investment renovation work in Las Vegas, where budget discipline matters as much as the finished look.",
    detail:
      "An investor's budget only works if it holds. We define the scope up front, track costs against it, and bring any change to the owner for approval before the work moves ahead.",
    scopeConfirmed: false,
  },
  {
    slug: "satin-mist",
    heroImage: "/images/projects/satin-mist/hero.webp",
    galleryImages: ["/images/projects/satin-mist/01.webp", "/images/projects/satin-mist/02.webp", "/images/projects/satin-mist/03.webp", "/images/projects/satin-mist/04.webp", "/images/projects/satin-mist/05.webp"],
    beforeAfter: [
      { id: "kitchen", label: "Kitchen", beforeImage: "/images/projects/satin-mist/before/kitchen.webp", afterImage: "/images/projects/satin-mist/after/kitchen.webp" },
      { id: "primary-bath", label: "Primary Bath", beforeImage: "/images/projects/satin-mist/before/primary-bath.webp", afterImage: "/images/projects/satin-mist/after/primary-bath.webp" },
    ],
    address: "213 Satin Mist",
    city: "Las Vegas, NV",
    projectType: "Home Remodeling",
    serviceSlug: "home-remodeling-las-vegas",
    summary:
      "213 Satin Mist is a G3P home remodeling project in Las Vegas, guided by a simple idea: a home should fit the people who live in it.",
    detail:
      "Good remodels begin with good questions. We ask how a space is used, what isn't working, and what matters most, then shape the layout, materials, and finishes around the answers.",
    scopeConfirmed: false,
  },
  {
    slug: "sienna-vista",
    heroImage: "/images/projects/sienna-vista/hero.webp",
    galleryImages: ["/images/projects/sienna-vista/01.webp", "/images/projects/sienna-vista/02.webp", "/images/projects/sienna-vista/03.webp", "/images/projects/sienna-vista/04.webp", "/images/projects/sienna-vista/05.webp"],
    address: "9336 Sienna Vista",
    city: "Las Vegas, NV",
    projectType: "Investment Property Renovation",
    serviceSlug: "investment-property-renovation-las-vegas",
    summary:
      "9336 Sienna Vista is a G3P investment property renovation in Las Vegas, the kind of project where a well-planned schedule protects the return.",
    detail:
      "Every week a property sits unfinished adds to its holding costs. We line up trades, materials, and inspections in advance so the work can move from one phase to the next without avoidable gaps.",
    scopeConfirmed: false,
  },
  {
    slug: "hanging-rock",
    heroImage: "/images/projects/hanging-rock/hero.webp",
    galleryImages: ["/images/projects/hanging-rock/01.webp", "/images/projects/hanging-rock/02.webp", "/images/projects/hanging-rock/03.webp", "/images/projects/hanging-rock/04.webp", "/images/projects/hanging-rock/05.webp"],
    beforeAfter: [
      { id: "front-exterior", label: "Front Exterior", beforeImage: "/images/projects/hanging-rock/before/front-exterior.webp", afterImage: "/images/projects/hanging-rock/after/front-exterior.webp" },
      { id: "kitchen", label: "Kitchen", beforeImage: "/images/projects/hanging-rock/before/kitchen.webp", afterImage: "/images/projects/hanging-rock/after/kitchen.webp" },
      { id: "primary-bath", label: "Primary Bath", beforeImage: "/images/projects/hanging-rock/before/primary-bath.webp", afterImage: "/images/projects/hanging-rock/after/primary-bath.webp" },
      { id: "backyard", label: "Backyard", beforeImage: "/images/projects/hanging-rock/before/backyard.webp", afterImage: "/images/projects/hanging-rock/after/backyard.webp" },
      { id: "living-room", label: "Living Room", beforeImage: "/images/projects/hanging-rock/before/living-room.webp", afterImage: "/images/projects/hanging-rock/after/living-room.webp" },
    ],
    address: "2621 Hanging Rock Dr",
    city: "Las Vegas, NV",
    projectType: "Home Remodeling",
    serviceSlug: "home-remodeling-las-vegas",
    summary:
      "2621 Hanging Rock Dr is a G3P home remodeling project in Las Vegas, where careful planning comes before the first day of demolition.",
    detail:
      "Remodeling is easier to live with when the big decisions are already made. We settle scope, selections, and schedule early, so homeowners know what's happening and what comes next.",
    scopeConfirmed: false,
  },
  {
    slug: "camden-hills",
    heroImage: "/images/projects/camden-hills/hero.webp",
    galleryImages: ["/images/projects/camden-hills/01.webp", "/images/projects/camden-hills/02.webp", "/images/projects/camden-hills/03.webp", "/images/projects/camden-hills/04.webp", "/images/projects/camden-hills/05.webp"],
    beforeAfter: [
      { id: "front-exterior", label: "Front Exterior", beforeImage: "/images/projects/camden-hills/before/front-exterior.webp", afterImage: "/images/projects/camden-hills/after/front-exterior.webp" },
      { id: "kitchen", label: "Kitchen", beforeImage: "/images/projects/camden-hills/before/kitchen.webp", afterImage: "/images/projects/camden-hills/after/kitchen.webp" },
      { id: "primary-bath", label: "Primary Bath", beforeImage: "/images/projects/camden-hills/before/primary-bath.webp", afterImage: "/images/projects/camden-hills/after/primary-bath.webp" },
      { id: "backyard", label: "Backyard & Pool", beforeImage: "/images/projects/camden-hills/before/backyard.webp", afterImage: "/images/projects/camden-hills/after/backyard.webp" },
    ],
    address: "9624 Camden Hills",
    city: "Las Vegas, NV",
    projectType: "Investment Property Renovation",
    serviceSlug: "investment-property-renovation-las-vegas",
    summary:
      "9624 Camden Hills is a G3P investment property renovation in Las Vegas, managed for an audience that looks closely: buyers, renters, and inspectors.",
    detail:
      "Fresh finishes attract attention, but the work behind them has to stand up to inspection. We check quality at each phase, when problems are still simple to correct.",
    scopeConfirmed: false,
  },
  {
    slug: "snow-creek",
    heroImage: "/images/projects/snow-creek/hero.webp",
    galleryImages: ["/images/projects/snow-creek/01.webp", "/images/projects/snow-creek/02.webp", "/images/projects/snow-creek/03.webp", "/images/projects/snow-creek/04.webp", "/images/projects/snow-creek/05.webp"],
    beforeAfter: [
      { id: "front-exterior", label: "Front Exterior", beforeImage: "/images/projects/snow-creek/before/front-exterior.webp", afterImage: "/images/projects/snow-creek/after/front-exterior.webp" },
      { id: "kitchen", label: "Kitchen", beforeImage: "/images/projects/snow-creek/before/kitchen.webp", afterImage: "/images/projects/snow-creek/after/kitchen.webp" },
      { id: "backyard", label: "Backyard & Pool", beforeImage: "/images/projects/snow-creek/before/backyard.webp", afterImage: "/images/projects/snow-creek/after/backyard.webp" },
    ],
    address: "11468 Snow Creek Ave",
    city: "Las Vegas, NV",
    projectType: "General Contracting",
    serviceSlug: "general-contracting-las-vegas",
    summary:
      "11468 Snow Creek Ave is a G3P general contracting project in Las Vegas, with one team responsible for keeping the whole job moving together.",
    detail:
      "General contracting is coordination: the right trade, on site at the right time, working from the right scope. We manage that sequence and give the owner one point of contact throughout.",
    scopeConfirmed: false,
  },
  {
    slug: "altura-vista",
    heroImage: "/images/projects/altura-vista/hero.webp",
    galleryImages: ["/images/projects/altura-vista/01.webp", "/images/projects/altura-vista/02.webp", "/images/projects/altura-vista/03.webp", "/images/projects/altura-vista/04.webp", "/images/projects/altura-vista/05.webp"],
    beforeAfter: [
      { id: "front-exterior", label: "Front Exterior", beforeImage: "/images/projects/altura-vista/before/front-exterior.webp", afterImage: "/images/projects/altura-vista/after/front-exterior.webp" },
      { id: "kitchen", label: "Kitchen", beforeImage: "/images/projects/altura-vista/before/kitchen.webp", afterImage: "/images/projects/altura-vista/after/kitchen.webp" },
      { id: "primary-bath", label: "Primary Bath", beforeImage: "/images/projects/altura-vista/before/primary-bath.webp", afterImage: "/images/projects/altura-vista/after/primary-bath.webp" },
      { id: "backyard", label: "Backyard & Pool", beforeImage: "/images/projects/altura-vista/before/backyard.webp", afterImage: "/images/projects/altura-vista/after/backyard.webp" },
    ],
    address: "11305 Altura Vista Ave",
    city: "Las Vegas, NV",
    projectType: "Home Remodeling",
    serviceSlug: "home-remodeling-las-vegas",
    summary:
      "11305 Altura Vista Ave is a G3P home remodeling project in Las Vegas, built on the belief that finish work deserves as much care as framing.",
    detail:
      "The details are what you see and touch every day. We finish each remodel with a walkthrough against the approved scope, so the small things get the same attention as the big ones.",
    scopeConfirmed: false,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Position in the portfolio as a two-digit index: "01", "02", ... */
export function projectNumber(project: Project) {
  return String(projects.findIndex((p) => p.slug === project.slug) + 1).padStart(2, "0");
}
