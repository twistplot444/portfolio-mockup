import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import TokenList, { type Token } from "../components/casestudy/TokenList";

import heroScreen from "../../assets/work/revel/hero.jpg";
import projectsScreen from "../../assets/work/revel/projects.jpg";
import orderingScreen from "../../assets/work/revel/ordering.jpg";

const DIRECTION_PRINCIPLES = [
  {
    title: "Dark cinematic hero, light commercial below",
    body: "The first screen sets the mood in black; everything below the fold switches to a light, plain layout where prices, services and FAQs are easy to scan.",
  },
  {
    title: "One accent colour, used for the name",
    body: "The orange from the wordmark is reserved for the brand name and the main actions, so the page stays mostly black, white and grey.",
  },
  {
    title: "Say what is real",
    body: "Illustrations are captioned as illustrations, pending results are marked pending, and prices are shown in full. The design avoids implying proof the business doesn't have yet.",
  },
];

const TOKENS: Token[] = [
  { name: "Cream", hex: "#F7F7ED", usage: "Wordmark ground" },
  { name: "Black", hex: "#171717", usage: "“revel”, body text" },
  { name: "Orange, deep", hex: "#D9541E", usage: "Gradient start, accents" },
  { name: "Orange, light", hex: "#F2A358", usage: "Gradient end" },
];

export default function WorkRevel() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          liveUrl="https://revelexchange.co.uk"
          liveLabel="Visit revelexchange.co.uk"
          title="Revel Exchange"
          subtitle="Identity and website for my own growth and conversion agency, built around a two-line wordmark and a single orange accent."
          meta={[
            { label: "Role", value: "Brand application, web design & build" },
            { label: "Platform", value: "Website" },
            { label: "AI use", value: "Wordmark and some imagery AI-assisted" },
          ]}
        />

        <Section index="Overview" title="An agency site that doesn't oversell">
          <p className="cs-prose">
            Revel Exchange designs and builds websites, apps and automated
            tools, with a product for independent restaurants. The site has
            to win trust from restaurant owners who are wary of agencies,
            so the design leans on plain words, visible prices and real
            client work rather than awards and mood boards.
          </p>
        </Section>

        <BriefSection
          brief="An identity and site for a new, founder-led agency that restaurant owners can trust on a first visit."
          constraints="No track record of published results yet, a small team, and a crowded field of agencies that all promise growth."
          answer="A restrained black and grey layout with one orange accent, prices shown in full, and every illustration or pending result labelled as such."
        />

        <Section index="01 — Direction" title="Three principles behind the design">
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
          index="02 — Brand"
          title="A two-line wordmark and its palette"
          intro={
            <p className="cs-prose">
              The wordmark sets &ldquo;revel&rdquo; in black over
              &ldquo;exchange&rdquo; in a warm orange gradient. It was
              developed with the help of AI tools; I built the colour
              system and the site around it.
            </p>
          }
        >
          <h3 className="cs-subheading">Brand palette</h3>
          <TokenList tokens={TOKENS} />
        </Section>

        <Section index="03 — Screens" title="From the hero to the product page">
          <ScreensRow
            project="Revel Exchange"
            screens={[
              { src: heroScreen, caption: "Home hero" },
              { src: projectsScreen, caption: "Projects" },
              { src: orderingScreen, caption: "The Regulars System page" },
            ]}
          />
          <p className="cs-prose cs-note">
            Some photography on the live site, including the hero image, is
            AI-generated.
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
