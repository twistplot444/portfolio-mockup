import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import PlanetChowTypeScale from "../components/casestudy/PlanetChowTypeScale";
import PlanetChowColorTokens from "../components/casestudy/PlanetChowColorTokens";

import scrollDemoVideo from "../../assets/work/planet-chow/scroll-demo.mp4";
import orbitScreen from "../../assets/work/planet-chow/orbit.png";
import festivalScreen from "../../assets/work/planet-chow/festival.png";
import studioScreen from "../../assets/work/planet-chow/studio.png";
import dropScreen from "../../assets/work/planet-chow/drop.png";
import awardsScreen from "../../assets/work/planet-chow/awards.png";
import certifiedScreen from "../../assets/work/planet-chow/certified.png";
import tableScreen from "../../assets/work/planet-chow/table.png";
import ecosystemScreen from "../../assets/work/planet-chow/ecosystem.png";

const DIRECTION_PRINCIPLES = [
  {
    title: "One continuous flight, no cuts",
    body: "The whole site is framed as a camera flying through a planet's orbit and down into its surface. Scroll position maps directly to camera position, so moving between chapters never reads as a page transition.",
  },
  {
    title: "A colour per chapter",
    body: "Amber marks the festival and awards chapters; mint marks the drop and the certified marketplace. The accent colour is the visitor's spatial cue for which part of the world they're currently flying through.",
  },
  {
    title: "Condensed type built to shout",
    body: "Oswald headlines run at festival-poster scale, paired with a quiet Inter body face underneath keeping the drama in the headline and the information in the paragraph that follows it.",
  },
];

const IA_GROUPS = [
  { name: "Orbit", screens: "Establishing shot of the planet, ring system, and scroll-to-enter prompt" },
  { name: "Festival", screens: "Six-city event listing Lagos, Dubai, London and beyond" },
  { name: "Studio", screens: "Documentaries, chef interviews, and farm-to-table features" },
  { name: "The Drop", screens: "Streetwear launch range tee, hoodie, apron, accessories" },
  { name: "Awards", screens: "Planet Chow Awards Africa, the plates worth celebrating" },
  { name: "Certified", screens: "Restaurant badge marketplace reviewed, approved, trusted" },
  { name: "The Table", screens: "Community and creator spotlight, led by Chef Jaden" },
  { name: "Ecosystem", screens: "Closing chapter join the movement or partner with it" },
];

const CONTENT_MODEL = [
  { stat: "8", label: "flythrough chapters, one continuous scroll" },
  { stat: "2", label: "accent tracks: amber for festival & awards, mint for shop & certified" },
  { stat: "10", label: "colour tokens across a near-black space palette" },
];

const OUTCOME_STATS = [
  { value: "8", label: "chapters flown through as one scroll" },
  { value: "10", label: "colour tokens" },
  { value: "2", label: "typefaces, display and body" },
  { value: "1", label: "continuous camera move, zero hard cuts" },
];

export default function WorkPlanetChow() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          title="Planet Chow"
          subtitle="A scroll-cinematic brand site that flies visitors through a global food culture movement the festival, the studio, the drop, the awards, and the certified marketplace as one continuous world."
          meta={[
            { label: "Role", value: "Design & build" },
            { label: "Platform", value: "Web · scroll-driven single page" },
            { label: "Scope", value: "8 chapters, cinematic scroll engine" },
          ]}
        />

        <div className="cs-video">
          <video
            className="cs-video__player"
            src={scrollDemoVideo}
            poster={orbitScreen}
            autoPlay
            loop
            muted
            playsInline
            aria-label="Screen recording of scrolling through the Planet Chow site, showing the continuous camera flight from orbit through every chapter"
          />
          <p className="cs-video__caption">Scrolling through all eight chapters, one continuous flight</p>
        </div>

        <Section index="Overview" title="A brand, told as a place you fly through">
          <p className="cs-prose">
            Planet Chow is a food festival, a media studio, a streetwear drop,
            an awards show, and a certified marketplace all under one name.
            Rather than spreading that across separate pages, the site treats
            it as a single planet: you enter in orbit and scroll your way down
            through each chapter, arriving at the ecosystem that ties them
            together.
          </p>
        </Section>

        <BriefSection
          brief="Present a food festival, a media studio, a streetwear drop, an awards show and a certified marketplace under one brand name."
          constraints="Five very different offers that could easily split into five disconnected sites and lose the sense of one movement."
          answer="One planet you scroll down through: eight chapters in a single continuous camera move, a colour per chapter, and condensed type built to shout."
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
          index="02 — Information architecture"
          title="Eight chapters, one flight path"
          intro={
            <p className="cs-prose">
              A persistent chapter nav lets visitors jump straight to a
              section, but the default path is scroll: orbit into the
              festival, the studio, the drop, the awards, the certified
              marketplace, the table, then out into the wider ecosystem.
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
          title="Condensed headlines, near-black space"
          intro={
            <p className="cs-prose">
              A single condensed display face carries every chapter's
              headline, and a ten-token near-black palette keeps the planet
              dark while amber and mint stay reserved for their own chapters
              only never mixed on the same screen.
            </p>
          }
        >
          <h3 className="cs-subheading">Typography</h3>
          <PlanetChowTypeScale />

          <h3 className="cs-subheading">Colour tokens</h3>
          <PlanetChowColorTokens />

          <h3 className="cs-subheading">Component kit</h3>
          <div className="a11y-grid">
            {CONTENT_MODEL.map((item) => (
              <div className="a11y-card" key={item.label}>
                <span className="a11y-card__stat">{item.stat}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section index="04 — Screens" title="From orbit to the ecosystem">
          <ScreensRow
            project="Planet Chow"
            screens={[
              { src: orbitScreen, caption: "Orbit" },
              { src: festivalScreen, caption: "Festival" },
              { src: studioScreen, caption: "Studio" },
              { src: dropScreen, caption: "The Drop" },
              { src: awardsScreen, caption: "Awards" },
              { src: certifiedScreen, caption: "Certified" },
              { src: tableScreen, caption: "The Table" },
              { src: ecosystemScreen, caption: "Ecosystem" },
            ]}
          />
        </Section>

        <Section index="05 — Outcome" title="What shipped">
          <p className="cs-prose">
            A single scroll-driven site that carries a festival, a media
            studio, a merch drop, an awards show, and a certified marketplace
            as one continuous flight through a planet no separate landing
            pages, no hard cuts between chapters, just one world you scroll
            your way into.
          </p>
          <div className="outcome-stats">
            {OUTCOME_STATS.map((stat) => (
              <div className="outcome-stats__item" key={stat.label}>
                <span className="outcome-stats__value">{stat.value}</span>
                <span className="outcome-stats__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </Section>

        <div className="cs-cta">
          <a
            href="https://planet-chow.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill--solid"
          >
            Visit Planet Chow
          </a>
          <a href="mailto:hello@bolutifebankole.com" className="pill pill--outline">
            Get in touch
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
