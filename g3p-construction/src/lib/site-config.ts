// Central place for business information used across the site (header, footer,
// contact page, structured data, metadata, legal pages).

export const siteConfig = {
  name: "G3P Construction",
  tagline: "Quality. Integrity. Results.",
  description:
    "G3P Construction is a Las Vegas construction and renovation company serving homeowners and real estate investors with general contracting, home remodeling, and investment property renovation.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.g3pconstruction.com",

  phone: "(702) 339-2150",
  phoneHref: "tel:+17023392150",
  // Primary contact address: footer, legal pages, structured data.
  email: "ashton@g3pconstruction.com",
  emails: {
    ashton: "ashton@g3pconstruction.com",
    josh: "josh@g3pconstruction.com",
    daniel: "daniel@g3pconstruction.com",
  },

  // Replace with the verified license number (number only). The footer hides
  // the license text for as long as this value is empty or starts with "TODO".
  license: "TODO: Add NV Contractor License #",

  address: {
    // Service-area business: no public street address or ZIP is published.
    streetAddress: "",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "",
    addressCountry: "US",
  },
  hours: "Monday–Saturday, 7:00 AM – 5:00 PM",
  hoursShort: "Mon–Sat · 7:00 AM – 5:00 PM",

  serviceAreas: [
    "Las Vegas",
    "Henderson",
    "Summerlin",
    "North Las Vegas",
    "Enterprise",
    "Spring Valley",
    "Southern Highlands",
    "Green Valley",
    "Mountain's Edge",
    "Centennial Hills",
  ],

  social: {
    // Add real profile URLs once created
    instagram: "",
    facebook: "",
    linkedin: "",
  },
};

export const teamContacts = [
  { name: "Ashton", email: siteConfig.emails.ashton },
  { name: "Josh", email: siteConfig.emails.josh },
  { name: "Daniel", email: siteConfig.emails.daniel },
];

/** The license number if a real one has been set, otherwise null. */
export function getPublicLicense(): string | null {
  const license = siteConfig.license.trim();
  return license && !license.startsWith("TODO") ? license : null;
}

export type SiteConfig = typeof siteConfig;
