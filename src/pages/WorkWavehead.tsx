import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import WaveheadTypeScale from "../components/casestudy/WaveheadTypeScale";
import WaveheadColorTokens from "../components/casestudy/WaveheadColorTokens";

import homeScreen from "../../assets/work/wavehead/home-crop.jpg";
import aboutScreen from "../../assets/work/wavehead/about-crop.jpg";
import serviceScreen from "../../assets/work/wavehead/service-detail-crop.png";
import blogScreen from "../../assets/work/wavehead/blog-crop.jpg";
import contactScreen from "../../assets/work/wavehead/contact-crop.jpg";

const DIRECTION_PRINCIPLES = [
  {
    title: "Credibility over hype",
    body: "A brand considering radio and audio for the first time needs to trust the agency before they trust the medium so the design leans editorial and calm, not a wall of neon waveforms.",
  },
  {
    title: "Founders, not a faceless studio",
    body: "The About page leads with real names and faces Arthur Black and Laura Hall rather than generic team-culture stock photography.",
  },
  {
    title: "Content is the proof",
    body: "The blog isn't an afterthought bolted onto a template it's the evidence of expertise, so it had to be genuinely easy for the team to publish to themselves.",
  },
];

const IA_GROUPS = [
  { name: "Home", screens: "Hero · About teaser · Services · Why choose us · Testimonials · Blog preview · FAQ · CTA" },
  { name: "Services", screens: "3 CMS-backed offerings, each with its own detail page" },
  { name: "About", screens: "Mission & values · Impact stats · Founders · Testimonial" },
  { name: "Blog", screens: "CMS article grid across 4 categories, each with its own detail page" },
  { name: "Contact", screens: "Consultation CTA · Message form · FAQ" },
];

const CONTENT_MODEL = [
  { stat: "3", label: "services, each with its own detail page" },
  { stat: "5", label: "articles across 4 categories" },
  { stat: "2", label: "collections reused across Home, Blog & detail pages" },
];

const QA_FIXES = [
  {
    finding: "Two blog post titles and the About page stats/testimonial still carried copy from the source template an unrelated agency, not Wavehead.",
    fix: "Retitled both posts to match their already-correct excerpts, rewrote the testimonial and stat labels, and fixed the footer credit.",
  },
  {
    finding: "Two blog card instances (on Home and on the Blog index) showed the same hardcoded excerpt instead of each article's real description.",
    fix: "Rebound both to the article's actual CMS field, matching how the other cards already worked.",
  },
];

export default function WorkWavehead() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          title="Wavehead"
          subtitle="A website for an audio and radio media agency built to make a brand-new medium feel credible to brands, with a CMS the team can actually run themselves."
          meta={[
            { label: "Role", value: "Web design — UX & UI" },
            { label: "Platform", value: "Website, built in Framer" },
            { label: "Scope", value: "5 pages, CMS-driven blog & services" },
          ]}
        />

        <Section index="Overview" title="Making a new medium feel credible">
          <p className="cs-prose">
            Wavehead helps brands, artists, and communities reach audiences
            through radio, streaming, and podcasts a pitch that's easy to
            say and hard to make feel trustworthy on a first visit. The brief
            was a site that reads like an established creative agency, not a
            template, while staying simple enough for a two-person founding
            team to keep updated themselves.
          </p>
        </Section>

        <BriefSection
          brief="A site that reads like an established creative agency, not a template, for a business selling radio and audio to brands new to the medium."
          constraints="A two-person founding team had to keep it updated themselves, without a designer in the loop for every post or service."
          answer="Credibility over hype: an editorial single-typeface system, real founders instead of stock photography, and CMS-backed services and blog."
        />

        <Section
          index="01 — Direction"
          title="Three principles behind the design"
        >
          <div className="insight-grid">
            {DIRECTION_PRINCIPLES.map((item) => (
              <div className="insight-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          index="02 — Information architecture"
          title="Five pages, two of them content-managed"
          intro={
            <p className="cs-prose">
              Services and Blog are both backed by CMS collections rather
              than hand-built pages, so new offerings and articles can go
              live without touching the design.
            </p>
          }
        >
          <div className="ia-list">
            {IA_GROUPS.map((group, i) => (
              <div className="ia-list__row" key={group.name}>
                <span className="ia-list__index">{String(i + 1).padStart(2, "0")}</span>
                <span className="ia-list__name">{group.name}</span>
                <span className="ia-list__screens">{group.screens}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section
          index="03 — Design system"
          title="A calm, editorial system"
          intro={
            <p className="cs-prose">
              One typeface carries the whole site Poppins for both
              headings and body copy paired with a small, deliberately
              restrained colour palette built on deep forest green.
            </p>
          }
        >
          <h3 className="cs-subheading">Typography</h3>
          <WaveheadTypeScale />

          <h3 className="cs-subheading">Colour tokens</h3>
          <WaveheadColorTokens />

          <h3 className="cs-subheading">Content model</h3>
          <div className="a11y-grid">
            {CONTENT_MODEL.map((item) => (
              <div className="a11y-card" key={item.label}>
                <span className="a11y-card__stat">{item.stat}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section index="04 — Screens" title="From homepage to detail page">
          <ScreensRow
            project="Wavehead"
            screens={[
              { src: homeScreen, caption: "Home" },
              { src: aboutScreen, caption: "About" },
              { src: serviceScreen, caption: "Service detail" },
              { src: blogScreen, caption: "Blog" },
              { src: contactScreen, caption: "Contact" },
            ]}
          />
        </Section>

        <Section
          index="05 — Content QA"
          title="Auditing the content, not just the layout"
          intro={
            <p className="cs-prose">
              A pass through every page against its live CMS data turned up
              a few leftovers from the site's starting template worth
              catching before launch, since they're the kind of thing a
              visitor notices immediately and a designer easily misses.
            </p>
          }
        >
          <div className="finding-list">
            {QA_FIXES.map((item) => (
              <div className="finding-list__row" key={item.finding}>
                <div>
                  <p className="finding-list__label">Found</p>
                  <p>{item.finding}</p>
                </div>
                <div>
                  <p className="finding-list__label">Fixed</p>
                  <p>{item.fix}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section index="06 — Outcome" title="What shipped">
          <p className="cs-prose">
            A five-page site with two fully CMS-backed sections, a
            restrained single-typeface system, and content that's been
            checked line-by-line against what the team actually offers
            ready to hand off and keep growing without a designer in the
            loop for every new post or service.
          </p>
        </Section>

        <div className="cs-cta">
          <a href="mailto:hello@bolutifebankole.com" className="pill pill--solid">
            Get in touch
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
