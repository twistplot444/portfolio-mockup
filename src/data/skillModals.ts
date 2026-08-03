export type SkillProject = {
  name: string;
  kind: string;
  body: string;
};

export type SkillContent = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  workHeading: string;
  projects: SkillProject[];
  ctaLabel: string;
  ctaSubject: string;
};

export const SKILL_MODALS: Record<string, SkillContent> = {
  "Web Design & Development": {
    eyebrow: "Web Design & Development",
    title: "Web Designer in Birmingham",
    paragraphs: [
      "I'm Bolutife Bankole, a web designer and developer working with businesses in Birmingham and across the UK. I design and build fast, search-optimised websites end to end, from the first wireframe to a live, indexable site on modern hosting.",
      "Every Birmingham web design project covers the same ground: who the site is for, what they're trying to do, and how to get them there in as few taps as possible, then clean, accessible code and on-page SEO so the site can actually be found.",
    ],
    workHeading: "Selected web design work",
    projects: [
      {
        name: "Wavehead",
        kind: "Audio & radio media agency",
        body: "A bold, editorial marketing site for an audio and radio agency. I designed and built the layout, motion, and a booking flow that puts the studio's work front and centre, fast to load and structured so search engines can read every service page.",
      },
      {
        name: "Planet Chow",
        kind: "Food-culture brand website",
        body: "A scroll-cinematic brand site for a global food-culture movement, pairing a 3D orbit hero with awards, certification, and story sections. Built for performance and shareability, with clean markup underneath the visuals.",
      },
    ],
    ctaLabel: "Start a project",
    ctaSubject: "Web design project in Birmingham",
  },

  "UX Research": {
    eyebrow: "UX Research",
    title: "Research that de-risks the build",
    paragraphs: [
      "Before a single pixel moves, I work to understand the people a product is for, what they're trying to get done, and where the current experience gets in their way. That means interviews, flow audits, and testing prototypes with real users.",
      "Good research turns opinions into evidence. It's the difference between redesigning on a hunch and knowing exactly which screen is costing you sign-ups.",
    ],
    workHeading: "Research in practice",
    projects: [
      {
        name: "All Market",
        kind: "Two-sided marketplace app",
        body: "Buyers and sellers want very different things from the same product. Mapping both journeys, browsing and multi-vendor checkout on one side, inventory and order management on the other, kept an 80+ screen app coherent instead of two apps bolted together.",
      },
      {
        name: "Meridian",
        kind: "Crypto trading terminal",
        body: "The users range from cautious first-timers to power traders. Research shaped a layout that stays legible under pressure without hiding the tools experienced traders expect.",
      },
    ],
    ctaLabel: "Discuss a project",
    ctaSubject: "UX research project",
  },

  "User Interface Design": {
    eyebrow: "User Interface Design",
    title: "Interface design, down to the last token",
    paragraphs: [
      "I design interfaces as systems: type scales, colour tokens, spacing, and components that stay consistent across every screen and scale as the product grows. The hero screen everyone screenshots and the setting nobody notices get the same care.",
      "The result is a UI that feels obvious to use and effortless for a team to build on, handed over with the tokens and states engineers actually need.",
    ],
    workHeading: "Selected interface work",
    projects: [
      {
        name: "All Market",
        kind: "iOS design system",
        body: "A full design system spanning 80+ screens in light and dark, covering onboarding, search, product detail, checkout, and a seller dashboard from one consistent component set.",
      },
      {
        name: "Meridian",
        kind: "Trading interface",
        body: "A dense interface where every pixel earns its place, tuned so critical numbers stay readable and key actions stay reachable in a high-stakes context.",
      },
    ],
    ctaLabel: "Discuss a project",
    ctaSubject: "UI design project",
  },

  "SEO & Digital Marketing": {
    eyebrow: "SEO & Digital Marketing",
    title: "Websites built to be found",
    paragraphs: [
      "A beautiful site nobody can find isn't finished. I build with search in mind: clean, crawlable markup, correct canonicals, sitemaps and metadata, fast loads, and content structured around the terms people actually search for.",
      "From technical fixes to on-page copy and measurement, I help sites go from invisible to indexed, then keep improving what the data shows is working.",
    ],
    workHeading: "SEO in practice",
    projects: [
      {
        name: "This portfolio",
        kind: "Technical & on-page SEO",
        body: "I audited and optimised this site end to end, resolving a www / non-www canonical conflict, adding metadata and a sitemap, and rewriting thin pages into real, indexable content.",
      },
      {
        name: "Wavehead",
        kind: "Media-agency website",
        body: "Built so every service has its own crawlable, well-structured page, fast and readable for both people and search engines.",
      },
    ],
    ctaLabel: "Discuss a project",
    ctaSubject: "SEO project",
  },
};
