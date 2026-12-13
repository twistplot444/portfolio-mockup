import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import MeridianTypeScale from "../components/casestudy/MeridianTypeScale";
import MeridianColorTokens from "../components/casestudy/MeridianColorTokens";

import heroScreen from "../../assets/work/meridian/hero.png";
import marketsScreen from "../../assets/work/meridian/markets.png";
import tradeScreen from "../../assets/work/meridian/trade-terminal.png";
import earnScreen from "../../assets/work/meridian/earn.png";
import pricingScreen from "../../assets/work/meridian/pricing.png";
import signUpScreen from "../../assets/work/meridian/sign-up.png";

const DIRECTION_PRINCIPLES = [
  {
    title: "Numbers do the convincing",
    body: "A live ticker, a real order book, and a proof-of-reserves bar sit right on the landing page trust is demonstrated in the interface, not just claimed in the copy.",
  },
  {
    title: "Dark by default",
    body: "Traders live in this screen for hours. A low-glare dark palette with a single amber accent stays calm at 2am and legible at midday.",
  },
  {
    title: "One typeface per job",
    body: "A geometric sans for headlines, a quiet body face for anything read at length, and a monospace for every single number so the eye never has to re-calibrate mid-page.",
  },
];

const IA_GROUPS = [
  { name: "Landing", screens: "Live ticker · Hero · Markets table · Feature grid · Developer API · Security & proof of reserves · CTA" },
  { name: "Markets", screens: "320+ assets, filterable by spot / perps / gainers / losers, with 7-day sparkline per row" },
  { name: "Trade terminal", screens: "Order book · Candlestick chart · Buy/sell ticket · Open orders & history" },
  { name: "Earn", screens: "Flexible & locked staking rates · Total value locked · 3-step how-it-works" },
  { name: "Pricing", screens: "Standard / Pro / Institutional tiers · Full maker-taker fee schedule by volume" },
  { name: "Sign up", screens: "Social or email auth · Password strength · Trust panel with stats & testimonial" },
];

const CONTENT_MODEL = [
  { stat: "6", label: "screens, marketing site through to the live terminal" },
  { stat: "5", label: "component sets: buttons, link, feature card, trust card, ticker" },
  { stat: "10", label: "colour tokens, from app background to price-up/down" },
];

const OUTCOME_STATS = [
  { value: "6", label: "screens shipped" },
  { value: "10", label: "colour tokens" },
  { value: "3", label: "typefaces, one job each" },
  { value: "40+", label: "jurisdictions covered in the licensing copy" },
];

export default function WorkMeridian() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          title="Meridian"
          subtitle="A precision crypto exchange marketing site, product screens, and the design system holding both together."
          meta={[
            { label: "Role", value: "Design & build" },
            { label: "Platform", value: "Web · 1440" },
            { label: "Scope", value: "6 screens, dark-mode design system" },
          ]}
        />

        <Section index="Overview" title="Two audiences, one interface">
          <p className="cs-prose">
            Crypto exchanges tend to land on one of two extremes a
            meme-coin landing page selling hype, or an institutional
            terminal that assumes you already know what a maker-taker fee
            is. Meridian needed to be the first thing a curious first-time
            trader is comfortable clicking "Get started" on, and still hold
            up as the daily tool of someone routing real size through the
            order book.
          </p>
        </Section>

        <BriefSection
          brief="An exchange a first-time trader is comfortable clicking “Get started” on, that still holds up as the daily tool of someone trading real size."
          constraints="Two very different audiences in one interface, with fees and licensing detail that had to be readable rather than buried."
          answer="Numbers do the convincing, dark by default, one typeface per job: a 10-token dark-mode system that runs from the landing page to the live trading terminal."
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
          title="Marketing site through to the live terminal"
          intro={
            <p className="cs-prose">
              Every screen from the public landing page to the order book
              is assembled from the same token set and component kit, so
              the transition from "just looking" to "placing a trade" never
              feels like switching products.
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
          title="Built for numbers at speed"
          intro={
            <p className="cs-prose">
              Three typefaces split cleanly by job, and a ten-token dark
              palette where green and red are reserved exclusively for price
              movement never reused for anything else on the page.
            </p>
          }
        >
          <h3 className="cs-subheading">Typography</h3>
          <MeridianTypeScale />

          <h3 className="cs-subheading">Colour tokens</h3>
          <MeridianColorTokens />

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

        <Section index="04 — Screens" title="From the landing page to the order book">
          <ScreensRow
            project="Meridian"
            screens={[
              { src: heroScreen, caption: "Landing" },
              { src: marketsScreen, caption: "Markets" },
              { src: tradeScreen, caption: "Trade terminal" },
              { src: earnScreen, caption: "Earn" },
              { src: pricingScreen, caption: "Pricing" },
              { src: signUpScreen, caption: "Sign up" },
            ]}
          />
        </Section>

        <Section index="05 — Outcome" title="What shipped">
          <p className="cs-prose">
            A complete dark-mode system spanning marketing and product
            landing page, markets browser, live trading terminal, staking,
            pricing, and onboarding all reading as one interface, with
            fee schedules and licensing detail transparent enough that
            "fees you can actually read" is a promise the pricing page
            keeps.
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
