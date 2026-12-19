export const SITE_URL = "https://www.bolutifebankole.com";

type PageSeo = { path: string; title: string; description: string };

/** Every public page. scripts/prerender.mjs writes one HTML file per entry. */
export const PAGES: PageSeo[] = [
  {
    path: "/",
    title: "Bolutife Bankole — Product Designer",
    description:
      "UK-based product designer Bolutife Bankole — end-to-end app and web design for marketplaces, fintech, and brand teams, from research to polished, shipped UI.",
  },
  {
    path: "/work",
    title: "Work — Bolutife Bankole",
    description:
      "App and web design case studies by Bolutife Bankole: All Market, Wavehead, Meridian, Planet Chow, Mídé Lagos, 8Figurez and Revel Exchange.",
  },
  {
    path: "/work/all-market",
    title: "All Market case study — Bolutife Bankole",
    description:
      "A mobile marketplace that gives independent makers the same shopping experience as the big platforms and gives buyers one trustworthy place to find them.",
  },
  {
    path: "/work/wavehead",
    title: "Wavehead case study — Bolutife Bankole",
    description:
      "A website for an audio and radio media agency, built to make a brand-new medium feel credible to brands, with a CMS the team can run themselves.",
  },
  {
    path: "/work/meridian",
    title: "Meridian case study — Bolutife Bankole",
    description:
      "A precision crypto exchange: marketing site, product screens, and the design system holding both together.",
  },
  {
    path: "/work/planet-chow",
    title: "Planet Chow case study — Bolutife Bankole",
    description:
      "A scroll-cinematic brand site for a global food culture movement: the festival, the studio, the drop and the certified marketplace as one continuous world.",
  },
  {
    path: "/work/mide-lagos",
    title: "Mídé Lagos case study — Bolutife Bankole",
    description:
      "A direct-ordering website, iPhone app and staff tools for a Nigerian restaurant in Birmingham, designed to sit inside the restaurant's existing brand.",
  },
  {
    path: "/work/revel-exchange",
    title: "Revel Exchange case study — Bolutife Bankole",
    description:
      "Identity and website for Revel Exchange, my own growth and conversion agency, built around a two-line wordmark and a single orange accent.",
  },
  {
    path: "/work/8figurez",
    title: "8Figurez case study — Bolutife Bankole",
    description:
      "The official website for an independent Afrofusion, Afropop and R&B artist, built to send fans to the music and promoters and press to the right door.",
  },
  {
    path: "/about",
    title: "About — Bolutife Bankole",
    description:
      "Bolutife Bankole is a product designer who likes making the complicated feel obvious, working across research, interface design and web builds.",
  },
  {
    path: "/store",
    title: "Store — Bolutife Bankole",
    description: "Ready-made websites for sale, designed by Bolutife Bankole.",
  },
];
