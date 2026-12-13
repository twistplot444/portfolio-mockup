import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import Section from "../components/casestudy/Section";
import BriefSection from "../components/casestudy/BriefSection";
import CaseStudyHero from "../components/casestudy/CaseStudyHero";
import ScreensRow from "../components/casestudy/ScreensRow";
import TypeScale from "../components/casestudy/TypeScale";
import ColorTokens from "../components/casestudy/ColorTokens";

import onboardingWelcome from "../../assets/work/all-market/onboarding-welcome.png";
import searchResults from "../../assets/work/all-market/search-results.png";
import productDetail from "../../assets/work/all-market/product-detail.png";
import ordersDark from "../../assets/work/all-market/orders-dark.png";
import notificationsDark from "../../assets/work/all-market/notifications-dark.png";
import reviewsDark from "../../assets/work/all-market/reviews-dark.png";
import vendorProfile from "../../assets/work/all-market/vendor-profile.png";
import sellerDashboard from "../../assets/work/all-market/seller-dashboard.png";

const RESEARCH_INSIGHTS = [
  {
    title: "Trust is the whole product",
    body: "Buyers weren't evaluating a single item they were deciding whether to trust a stranger's small shop before they'd even look at what it sold.",
  },
  {
    title: "Sellers are running a business, not posting content",
    body: "Vendors interviewed were juggling spreadsheets, DMs, and calendar reminders. They wanted operational tools, not another listing page.",
  },
  {
    title: "One cart, many parcels",
    body: "A single checkout has to make multi-vendor shipping and delivery windows legible up front, not something buyers discover after paying.",
  },
];

const IA_GROUPS = [
  { name: "Onboarding & auth", screens: "Splash · Welcome · Location permission · Sign up · Verify code · Log in" },
  { name: "Discover & shop", screens: "Home · Search · Filters · Saved" },
  { name: "Product & cart", screens: "Product detail · Multi-vendor cart" },
  { name: "Checkout & orders", screens: "Address · Payment · Review · Order tracking · Cancellations & returns" },
  { name: "Seller tools", screens: "Apply to sell · Verification · Dashboard · Listings" },
  { name: "Account & trust", screens: "Profile · Payment methods · Reviews · Messages · Notifications" },
];

const USABILITY_ROUNDS = [
  {
    finding: "Participants hesitated at checkout, unsure if one payment covered both vendors' orders.",
    fix: "Added a per-vendor subtotal and delivery line inside a single cart, so the split is visible before checkout not discovered after.",
  },
  {
    finding: "Several buyers abandoned the payment step looking for their usual one-tap option.",
    fix: "Moved Apple Pay and Google Pay above saved cards as express options, matching the pattern people already default to elsewhere.",
  },
  {
    finding: "Sellers opened the dashboard and weren't sure what needed doing first.",
    fix: "Added a \"Needs your action\" module surfacing packing, restocking, and new reviews above the general listings feed.",
  },
];

const OUTCOME_STATS = [
  { value: "50+", label: "unique flows designed" },
  { value: "100+", label: "screens incl. dark mode" },
  { value: "11", label: "semantic colour tokens" },
  { value: "AA", label: "contrast, verified everywhere" },
];

export default function WorkAllMarket() {
  return (
    <>
      <NavBar />
      <main className="case-study-page">
        <CaseStudyHero
          title="All Market"
          subtitle="A mobile marketplace that gives independent makers the same shopping experience as the big platforms and gives buyers one trustworthy place to find them."
          meta={[
            { label: "Role", value: "Product designer — UX & UI" },
            { label: "Platform", value: "iOS & Android" },
            { label: "Scope", value: "50+ flows, design system, handoff" },
          ]}
        />

        <Section
          index="Overview"
          title="A shop window for the sellers big platforms overlook"
        >
          <p className="cs-prose">
            All Market started from a simple observation: independent sellers
            were building storefronts across Instagram DMs, resale apps, and
            their own Shopify sites, while buyers had no single place to find
            them with any confidence. The brief was to design a marketplace
            that felt as considered as a single-brand app, while staying
            honest about the fact that any order might ship from a different
            kitchen table or workshop.
          </p>
        </Section>

        <BriefSection
          brief="Design a marketplace that feels as considered as a single-brand app, giving buyers one trustworthy place to find independent sellers."
          constraints="Any order might ship from a different maker's kitchen table or workshop, so the design had to be honest about multi-vendor delivery, across iOS and Android."
          answer="Six flows under one navigation model, a token-based system with 11 semantic colours, and two rounds of usability testing, handed off with redlines and AA contrast checked throughout."
        />

        <Section
          index="01 — Research"
          title="Understanding both sides of the market"
          intro={
            <p className="cs-prose">
              Marketplace apps carry two users with conflicting needs
              buyers who want one cohesive experience, and vendors who need
              real visibility into their own small business. Research
              combined a competitive audit of marketplace, resale, and
              grocery-delivery apps, interviews with six home-based sellers,
              and a two-week diary study with eight buyers tracking how they
              currently discover and purchase from independent makers.
            </p>
          }
        >
          <div className="insight-grid">
            {RESEARCH_INSIGHTS.map((insight) => (
              <div className="insight-card" key={insight.title}>
                <h3>{insight.title}</h3>
                <p>{insight.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          index="02 — Information architecture"
          title="Six flows, one navigation model"
          intro={
            <p className="cs-prose">
              With over fifty unique screens across buyer and seller
              journeys, the priority was keeping navigation shallow most
              tasks resolve in two taps from the bottom tab bar.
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
          title="A token-based system built for handoff"
          intro={
            <p className="cs-prose">
              Every colour, spacing, and type value in the file resolves to a
              semantic token, documented in a dedicated engineering handoff
              so nothing ships as a guessed hex value.
            </p>
          }
        >
          <h3 className="cs-subheading">Typography</h3>
          <p className="cs-prose cs-prose--tight">
            Two families: Fraunces (serif) for display moments, prices, and
            vendor names and Geist (sans) for everything else.
          </p>
          <TypeScale />

          <h3 className="cs-subheading">Colour tokens</h3>
          <p className="cs-prose cs-prose--tight">
            Semantic tokens reference primitives code consumes the
            semantic layer only, never a raw value.
          </p>
          <ColorTokens />

          <h3 className="cs-subheading">Accessibility</h3>
          <div className="a11y-grid">
            <div className="a11y-card">
              <span className="a11y-card__stat">48×48</span>
              <p>Minimum touch target, exceeding WCAG 2.2's 24px floor.</p>
            </div>
            <div className="a11y-card">
              <span className="a11y-card__stat">16.5:1</span>
              <p>Contrast ratio for primary text on canvas — AAA, not just AA.</p>
            </div>
            <div className="a11y-card">
              <span className="a11y-card__stat">2×</span>
              <p>Full light and dark parity across every screen in the file.</p>
            </div>
          </div>
        </Section>

        <Section index="04 — Screens" title="From first open to first sale">
          <ScreensRow
            project="All Market"
            screens={[
              { src: onboardingWelcome, caption: "Welcome" },
              { src: searchResults, caption: "Search" },
              { src: productDetail, caption: "Product detail" },
              { src: ordersDark, caption: "Orders (dark)" },
              { src: notificationsDark, caption: "Notifications (dark)" },
              { src: reviewsDark, caption: "Reviews (dark)" },
              { src: vendorProfile, caption: "Vendor profile" },
              { src: sellerDashboard, caption: "Seller dashboard" },
            ]}
          />
        </Section>

        <Section
          index="05 — Usability testing"
          title="Two rounds, three fixes that stuck"
          intro={
            <p className="cs-prose">
              Moderated remote sessions with five participants per round,
              each working through a buyer task find a product, add two
              vendors' items to cart, check out and a seller task: list a
              product, respond to a review.
            </p>
          }
        >
          <div className="finding-list">
            {USABILITY_ROUNDS.map((round) => (
              <div className="finding-list__row" key={round.finding}>
                <div>
                  <p className="finding-list__label">Finding</p>
                  <p>{round.finding}</p>
                </div>
                <div>
                  <p className="finding-list__label">Change</p>
                  <p>{round.fix}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section index="06 — Outcome" title="What shipped">
          <p className="cs-prose">
            The final file handed to engineering covered every flow above, a
            complete token export, redlines, and accessibility notes
            enough for the team to build without re-litigating a single
            colour or spacing value.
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
