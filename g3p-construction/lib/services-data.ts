// Core services G3P actually performs, confirmed 2026-10-01. Keep this list
// scoped to real services.

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intro: string;
  scope: string[];
  approach: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "general-contracting-las-vegas",
    name: "General Contracting",
    shortName: "General Contracting",
    summary:
      "One accountable team for scope, schedule, permits, and trades on residential projects across the Las Vegas Valley.",
    primaryKeyword: "general contractor Las Vegas",
    secondaryKeywords: [
      "Las Vegas general contractor",
      "residential contractor Las Vegas",
      "construction company Las Vegas",
    ],
    intro:
      "Structural changes, whole-home renovations, and build-outs involve a lot of trades and a lot of decisions. G3P takes responsibility for all of it, so you have one team to call and one team that answers for the result.",
    scope: [
      "Project scheduling and subcontractor coordination",
      "Permit and inspection management",
      "Budget tracking and written change orders",
      "Quality checks at every phase of the work",
      "One point of contact from first call to final walkthrough",
    ],
    approach: [
      "The scope is in writing before any wall comes down.",
      "You get a real schedule, and you hear from us when it changes.",
      "We manage every trade on site, so you never have to referee.",
      "The final walkthrough checks the finished work against the original scope, line by line.",
    ],
    faqs: [
      {
        q: "Does G3P handle permits and inspections?",
        a: "Yes. When a project requires permits, we manage the applications and inspections as part of the job.",
      },
      {
        q: "Can you work while we're living in the home?",
        a: "Often, yes. We talk it through during the site walk, because living in the home affects how the work is sequenced and scheduled.",
      },
      {
        q: "How do I get an estimate?",
        a: "Send us the basics through the estimate form or call us. We'll discuss the project, arrange a site walk when it's a fit, and put the scope and estimate in writing.",
      },
    ],
  },
  {
    slug: "home-remodeling-las-vegas",
    name: "Home Remodeling & Renovation",
    shortName: "Home Remodeling",
    summary:
      "Kitchens, bathrooms, interiors, and whole-home remodels, planned around how you live and built to the scope you approved.",
    primaryKeyword: "home remodeling Las Vegas",
    secondaryKeywords: [
      "home renovation Las Vegas",
      "Las Vegas remodeling contractor",
      "kitchen and bathroom remodeling Las Vegas",
    ],
    intro:
      "You shouldn't have to leave your neighborhood to love your home. G3P manages your remodel from material selections through finish work, with the scope, budget, and schedule settled before demolition begins.",
    scope: [
      "Kitchen and bathroom remodeling",
      "Flooring, trim, paint, and fixtures",
      "Whole-home remodels and layout changes",
      "Help choosing materials, finishes, and fixtures",
      "Improvements that prepare a home for sale",
    ],
    approach: [
      "We start with how you use the space, then plan the work around it.",
      "Materials and finishes are selected before demolition starts.",
      "We keep the job site clean and organized, because it's your home.",
      "Budget and schedule changes need your approval first.",
    ],
    faqs: [
      {
        q: "Can I supply my own materials?",
        a: "Yes. Let us know early so we can account for owner-supplied materials in the scope, schedule, and agreement.",
      },
      {
        q: "What happens if the scope changes mid-project?",
        a: "We put the change in writing, including its effect on cost and schedule. You approve it before the work is done.",
      },
      {
        q: "Will you help me choose finishes?",
        a: "Yes. We help you work through materials, finishes, and fixtures during planning, so decisions are made before they can hold up construction.",
      },
    ],
  },
  {
    slug: "investment-property-renovation-las-vegas",
    name: "Investment Property Renovation",
    shortName: "Investment Property Renovation",
    summary:
      "Renovations for flips and rentals, scoped to your numbers and scheduled with your holding costs in mind.",
    primaryKeyword: "investment property renovation Las Vegas",
    secondaryKeywords: [
      "house flip contractor Las Vegas",
      "Las Vegas fix and flip contractor",
      "rental property renovation Las Vegas",
    ],
    intro:
      "On an investment property, every line of scope has to earn its place and every extra week costs you money. G3P plans the renovation around your exit, whether you're selling or leasing, and then manages the work to that plan.",
    scope: [
      "Full and cosmetic renovations for resale",
      "Rental-ready renovations and unit turns",
      "Scope planning around your budget, ARV, and comps",
      "Scheduling designed to limit holding time",
      "Renovation management for out-of-state owners",
    ],
    approach: [
      "We scope to the comps and the exit, so money goes where it adds value.",
      "The schedule is planned with your holding costs in mind.",
      "Written updates and photos keep you informed when you can't be on site.",
      "We finish with a detailed walkthrough, so the property is ready to list or lease.",
    ],
    faqs: [
      {
        q: "Do you work with out-of-state investors?",
        a: "Yes. Photos, written documentation, and scheduled updates let you follow the project and make decisions from anywhere.",
      },
      {
        q: "Can you scope a renovation to a target budget?",
        a: "Yes. Share your budget and exit plan, and we'll help you prioritize the work that matters most to buyers or renters.",
      },
      {
        q: "Will I get photos of the work?",
        a: "Yes. Photo documentation through each phase is part of how we run investment projects.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
