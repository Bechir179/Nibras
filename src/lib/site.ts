/**
 * Site-wide configuration. Replace the placeholder values before publishing.
 * Leave a value as an empty string to hide it from the site.
 */
export const siteConfig = {
  name: "Nibras",
  url: "https://example.com", // TODO: your real domain
  city: "Nouakchott, Mauritania",
  contact: {
    email: "", // e.g. "contact@your-domain.mr"
    phone: "", // e.g. "+222 ..."
  },
  social: {
    linkedin: "", // full URL
    x: "",
    facebook: "",
    github: "",
  },
  /** Optional POST endpoint for the contact form (see .env.example). */
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
};

export type SocialKey = keyof typeof siteConfig.social;
