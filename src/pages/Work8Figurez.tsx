import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import TokenList, { type Token } from "../components/casestudy/TokenList";

import homeScreen from "../../assets/work/8figurez/home.jpg";
import musicScreen from "../../assets/work/8figurez/music.jpg";
import releaseScreen from "../../assets/work/8figurez/release.jpg";
import pressScreen from "../../assets/work/8figurez/press.jpg";

const DIRECTION_PRINCIPLES = [
  {
    title: "The homepage as a poster wall",
    body: "Instead of a scrolling hero, the first screen is a grid of panels: the new single, the portrait, the catalogue, and booking. Every route a fan, promoter or journalist needs is visible before they scroll.",
  },
  {
    title: "Red, black and off-white",
    body: "The red comes from the artist's own red-lit photography. It is used for the panels and calls to action, set against near-black and a warm off-white so the photos carry the colour.",
  },
  {
    title: "Type that sounds like a gig poster",
    body: "Tall condensed capitals for headings, a monospaced face for the numbered labels, and a serif for the long bio, so each kind of content reads differently at a glance.",
  },
];

const IA_GROUPS = [
  { name: "Music", screens: "Latest single · full catalogue · one page per release with credits, video and where to listen" },
  { name: "Live", screens: "Confirmed dates · past shows · booking prompt" },
  { name: "About", screens: "Short and long bio · Nigeria, South Africa, UK story" },
  { name: "Press kit", screens: "Copyable bio · quick facts · discography · press photos · coverage list" },
  { name: "Contact", screens: "Booking, collaboration and press enquiries" },
];

const TOKENS: Token[] = [
  { name: "Night", hex: "#0C0C0C", usage: "Page background, header" },
  { name: "Signal red", hex: "#EC2C15", usage: "Panels, buttons, active states" },
  { name: "Paper", hex: "#EEEDE8", usage: "Headings on dark, light sections" },
];

const OUTCOME_STATS = [
  { value: "5", label: "releases, each with its own page" },
  { value: "23", label: "press articles collected in the press kit" },
  { value: "4", label: "routes in from the homepage: music, live, about, press" },
];

export default function Work8Figurez() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          title="8Figurez"
          subtitle="The official website for an independent Afrofusion, Afropop and R&B artist, built to send fans to the music and promoters and press to the right door."
          meta={[
            { label: "Role", value: "Web design & build" },
            { label: "Platform", value: "Website" },
            { label: "Photography", value: "The artist's own photos and cover art" },
          ]}
          liveUrl="https://www.8figurez.co.uk"
          liveLabel="Visit 8figurez.co.uk"
        />

        <Section index="Overview" title="One site for three audiences">
          <p className="cs-prose">
            An independent artist's website has to work for fans who want
            the new single, promoters who want to book a show, and
            journalists who need a bio and photos in a hurry. 8Figurez is
            Nigerian-born, UK-based, with roots in South Africa, and the
            site brings his catalogue, live dates and press coverage
            together in one place.
          </p>
        </Section>

        <BriefSection
          brief="An official site that leads with the latest release, holds the whole catalogue, and gives promoters and press a clear way in."
          constraints="Five releases and four years of press coverage to organise, existing photography to work with, and visitors arriving from very different places with different jobs to do."
          answer="A poster-wall homepage that shows every route at once, a page per release, and a press kit where the bio can be copied in one click."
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

        <Section index="02 — Information architecture" title="Five sections, numbered like a tracklist">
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
          title="Three colours, taken from the photos"
          intro={
            <p className="cs-prose">
              A deliberately small palette, so the artist's photography and
              cover art do the talking.
            </p>
          }
        >
          <h3 className="cs-subheading">Colour</h3>
          <TokenList tokens={TOKENS} />
        </Section>

        <Section index="04 — Screens" title="From the homepage to the press kit">
          <ScreensRow
            project="8Figurez"
            screens={[
              { src: homeScreen, caption: "Home" },
              { src: musicScreen, caption: "Music" },
              { src: releaseScreen, caption: "Release page" },
              { src: pressScreen, caption: "Press kit" },
            ]}
          />
        </Section>

        <Section index="05 — Outcome" title="What shipped">
          <p className="cs-prose">
            A live site with the full catalogue, a release page for every
            single, live dates, a booking route, and a press kit journalists
            can use without having to ask first.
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
          <a href="mailto:hello@bolutifebankole.com" className="pill pill--solid">
            Get in touch
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
