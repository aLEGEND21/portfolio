import type { Metadata } from "next";

export const siteDescription =
  "Full-stack developer, founder, and freelancer based in Chapel Hill, NC. Creator of ProfitGreen (7,000+ users).";

// Link-embed (Discord, iMessage) fields shared by every portfolio page. Next
// replaces `openGraph` wholesale instead of deep-merging it, so a page that
// overrides one field spreads this and sets its own `title` and `url`.
//
// Embeds stack site name, title, and description, so each says something
// different: no `siteName` (it would repeat the title), the title is just the
// name, and the description carries the role.
export const baseOpenGraph = {
  title: "Arnav Murthi",
  description: siteDescription,
  url: "/",
  type: "website",
  // Square headshot, pre-sized for crawlers (public/headshot.jpg is the
  // full-resolution original). Square + the `summary` twitter card is what
  // keeps Discord's embed image a compact thumbnail.
  images: [
    {
      url: "/og-headshot.jpg",
      width: 1200,
      height: 1200,
      alt: "Portrait of Arnav Murthi",
    },
  ],
} satisfies Metadata["openGraph"];
