import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import TokenList, { type Token } from "../components/casestudy/TokenList";

import homeScreen from "../../assets/work/mide-lagos/home.jpg";
import menuScreen from "../../assets/work/mide-lagos/menu.jpg";
import orderScreen from "../../assets/work/mide-lagos/order.jpg";
import rewardsScreen from "../../assets/work/mide-lagos/rewards.jpg";

const DIRECTION_PRINCIPLES = [
  {
    title: "Extend the brand, don't redraw it",
    body: "Mídé Lagos already had a logo, adire patterns and photography from its own designer. The job was to carry that identity into ordering, rewards and booking screens without it reading as a different product.",
  },
  {
    title: "The printed menu as the reference",
    body: "Wide-tracked capitals for dish names and buttons, chunky display headings and a handwritten line above each heading come straight from the restaurant's printed menu, so the site feels like the room.",
  },
  {
    title: "Green and ivory, with gold used sparingly",
    body: "Deep green and ivory carry almost every screen. Gold is kept for focus rings, dividers and the main call to action, so it still means something when it appears.",
  },
];

const IA_GROUPS = [
  { name: "Menu", screens: "Six sections · dietary and spice markers · sold-out states" },
  { name: "Order", screens: "Dish cards · options and add-ons · basket · checkout" },
  { name: "Club Lagos", screens: "Earn · climb · spend · three Yoruba-named tiers" },
  { name: "Book a table", screens: "Reservations · events · catering enquiries" },
  { name: "Staff and team apps", screens: "Live order board · sold-out and price changes · photo requests" },
];

const TOKENS: Token[] = [
  { name: "ink", hex: "#013220", usage: "Headings, primary buttons, hero bands" },
  { name: "ink-3", hex: "#046944", usage: "Hover and secondary green" },
  { name: "ivory", hex: "#F6F6E0", usage: "Page background" },
  { name: "ivory-dim", hex: "#E8E8CA", usage: "Cards and panels" },
  { name: "gold", hex: "#D3B25D", usage: "Focus ring, dividers, main CTA" },
  { name: "sage", hex: "#809990", usage: "Supporting text" },
  { name: "chilli", hex: "#A82F22", usage: "Spice marker" },
];

const TYPE_ROLES = [
  { stat: "Lilita One", label: "chunky capitals for page and section headings" },
  { stat: "Sriracha", label: "the handwritten line above each heading" },
  { stat: "Roboto", label: "body copy, and wide-tracked caps for dish names and buttons" },
];

const OUTCOME_STATS = [
  { value: "2,098", label: "page visits in 30 days, up 604%" },
  { value: "511", label: "visitors, up 461.5%" },
  { value: "832", label: "sessions" },
];

export default function WorkMideLagos() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          liveUrl="https://midelagos.com"
          liveLabel="Visit midelagos.com"
          title="Mídé Lagos"
          subtitle="A direct-ordering website, iPhone app and staff tools for a Nigerian restaurant in Birmingham, designed to sit inside the restaurant's existing brand."
          meta={[
            { label: "Role", value: "UI/UX design & build" },
            { label: "Platform", value: "Web, iPhone app, staff app" },
            { label: "Brand", value: "Original brand and photography by @theicekube" },
          ]}
        />

        <Section index="Overview" title="Ordering that looks like the restaurant">
          <p className="cs-prose">
            Mídé Lagos sold delivery through Uber Eats and had a site on
            Wix. The brief was its own way for guests to order, collect
            points and book a table, so the restaurant keeps the customer
            relationship instead of handing it to a delivery app. The brand
            already existed; my work was the interface design for the
            website, the ordering app and the staff app, and the build.
          </p>
        </Section>

        <BriefSection
          brief="Give guests a direct way to order, earn rewards and book, so regulars come back to the restaurant rather than to a delivery app."
          constraints="An established brand by another designer to respect, a 59-dish menu that changes daily, and staff who need to mark dishes sold out mid-service."
          answer="Menu-derived type, a restrained green, ivory and gold system, and sold-out, spice and vegetarian states designed into every dish card from the start."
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

        <Section index="02 — Information architecture" title="Five areas, one basket">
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
          title="Taken from the printed menu"
          intro={
            <p className="cs-prose">
              The palette was sampled from the live brand and the printed
              menu, then set up as tokens so the website and apps share it.
            </p>
          }
        >
          <h3 className="cs-subheading">Colour tokens</h3>
          <TokenList tokens={TOKENS} />

          <h3 className="cs-subheading">Three typefaces, one job each</h3>
          <div className="a11y-grid">
            {TYPE_ROLES.map((item) => (
              <div className="a11y-card" key={item.stat}>
                <span className="a11y-card__stat">{item.stat}</span>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section index="04 — Screens" title="From the homepage to Club Lagos">
          <ScreensRow
            project="Mídé Lagos"
            screens={[
              { src: homeScreen, caption: "Home" },
              { src: menuScreen, caption: "Menu" },
              { src: orderScreen, caption: "Order online" },
              { src: rewardsScreen, caption: "Club Lagos rewards" },
            ]}
          />
        </Section>

        <Section index="05 — Outcome" title="Where it stands">
          <p className="cs-prose">
            The website is live at midelagos.com with direct ordering and
            Club Lagos rewards. The iPhone app is in pre-launch. In the
            first month after the new site went live, traffic climbed
            sharply on the month before.
          </p>
          <div className="outcome-stats">
            {OUTCOME_STATS.map((stat) => (
              <div className="outcome-stats__item" key={stat.label}>
                <span className="outcome-stats__value">{stat.value}</span>
                <span className="outcome-stats__label">{stat.label}</span>
              </div>
            ))}
          </div>
          <p className="cs-prose cs-note">
            13 November to 13 December 2026, from the site's PostHog analytics.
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
