// G3P project portfolio. Addresses were supplied by the G3P team for use on
// this site. Copy is limited to what is known (location and project type) plus
// how G3P approaches that type of work. Do not add scope details, dates, or
// figures until they are confirmed; set scopeConfirmed to true when they are.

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
};

export const projects: Project[] = [
  {
    slug: "morning-grove",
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
