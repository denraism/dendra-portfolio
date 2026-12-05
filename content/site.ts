/**
 * ─────────────────────────────────────────────────────────────
 *  SITE IDENTITY & CONTACT
 * ─────────────────────────────────────────────────────────────
 *  Everything personal lives in /content. Components never
 *  hard-code copy, so edit these files to change the site.
 */

export const site = {
  name: "Dendra",
  role: "Developer & creative technologist",
  /** Public URL for share links. On Vercel the production domain is picked up automatically. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  description:
    "Dendra is a developer and creative technologist in Bali who builds websites, AI tools, learning simulations and animated short films.",

  location: {
    place: "Bali, Indonesia",
    short: "Bali",
    /** IANA time zone for the live clocks (Bali = WITA, UTC+8). */
    timeZone: "Asia/Makassar",
    zoneLabel: "WITA",
  },

  email: "nyomannanta126@gmail.com",
} as const;

export type Contact = {
  label: string;
  handle: string;
  url: string;
};

/** Shown in the contact section, in this order. Empty URLs are hidden. */
export const contacts: Contact[] = [
  { label: "GitHub", handle: "denraism", url: "https://github.com/denraism" },
  { label: "Instagram", handle: "@denramn", url: "https://www.instagram.com/denramn/" },
  { label: "LinkedIn", handle: "in/nyomandendramahesananta", url: "https://www.linkedin.com/in/nyomandendramahesananta" },
  { label: "WhatsApp", handle: "+62 878-9039-1191", url: "https://wa.me/6287890391191" },
];

export const activeContacts = contacts.filter((c) => c.url.trim() !== "");

export type NavItem = { label: string; id: string };

/** Floating navigation. Each id must match a section id on the page. */
export const navItems: NavItem[] = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Playground", id: "playground" },
  { label: "Contact", id: "contact" },
];
