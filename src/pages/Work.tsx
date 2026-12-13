import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import WorkHeading from "../components/WorkHeading";
import WorkListEntry from "../components/WorkListEntry";

import allMarketSearch from "../../assets/work/all-market/search-results.png";
import allMarketProduct from "../../assets/work/all-market/product-detail.png";
import allMarketVendorDark from "../../assets/work/all-market/vendor-profile-dark.png";
import allMarketCartDark from "../../assets/work/all-market/cart-dark.png";

import waveheadHome from "../../assets/work/wavehead/home-crop.jpg";
import waveheadAbout from "../../assets/work/wavehead/about-crop.jpg";
import waveheadBlog from "../../assets/work/wavehead/blog-crop.jpg";
import waveheadContact from "../../assets/work/wavehead/contact-crop.jpg";

import meridianHero from "../../assets/work/meridian/hero.png";
import meridianMarkets from "../../assets/work/meridian/markets.png";
import meridianTrade from "../../assets/work/meridian/trade-terminal.png";
import meridianEarn from "../../assets/work/meridian/earn.png";

import planetChowOrbit from "../../assets/work/planet-chow/orbit.png";
import planetChowFestival from "../../assets/work/planet-chow/festival.png";
import planetChowDrop from "../../assets/work/planet-chow/drop.png";
import planetChowCertified from "../../assets/work/planet-chow/certified.png";

import mideHome from "../../assets/work/mide-lagos/home.jpg";
import mideMenu from "../../assets/work/mide-lagos/menu.jpg";
import mideOrder from "../../assets/work/mide-lagos/order.jpg";
import mideRewards from "../../assets/work/mide-lagos/rewards.jpg";

import revelHero from "../../assets/work/revel/hero.jpg";
import revelProjects from "../../assets/work/revel/projects.jpg";
import revelOrdering from "../../assets/work/revel/ordering.jpg";

import figHome from "../../assets/work/8figurez/home.jpg";
import figMusic from "../../assets/work/8figurez/music.jpg";
import figRelease from "../../assets/work/8figurez/release.jpg";
import figPress from "../../assets/work/8figurez/press.jpg";

export default function Work() {
  return (
    <>
      <NavBar />
      <main>
        <WorkHeading />
        <div className="work-list">
          <WorkListEntry
            eyebrow="Marketplace app"
            title="All Market"
            description="A mobile marketplace that gives independent makers the same shopping experience as the big platforms and gives buyers one trustworthy place to find them."
            href="/work/all-market"
            screens={[
              { src: allMarketSearch, caption: "Search" },
              { src: allMarketProduct, caption: "Product detail" },
              { src: allMarketCartDark, caption: "Multi-vendor cart (dark)" },
              { src: allMarketVendorDark, caption: "Vendor profile (dark)" },
            ]}
          />
          <WorkListEntry
            eyebrow="Web design"
            title="Wavehead"
            description="A website for an audio and radio media agency built to make a brand-new medium feel credible to brands, with a CMS the team can actually run themselves."
            href="/work/wavehead"
            screens={[
              { src: waveheadHome, caption: "Home" },
              { src: waveheadAbout, caption: "About" },
              { src: waveheadBlog, caption: "Blog" },
              { src: waveheadContact, caption: "Contact" },
            ]}
          />
          <WorkListEntry
            eyebrow="Crypto exchange"
            title="Meridian"
            description="A precision crypto exchange marketing site, product screens, and the design system holding both together."
            href="/work/meridian"
            screens={[
              { src: meridianHero, caption: "Landing" },
              { src: meridianMarkets, caption: "Markets" },
              { src: meridianTrade, caption: "Trade terminal" },
              { src: meridianEarn, caption: "Earn" },
            ]}
          />
          <WorkListEntry
            eyebrow="Brand & web experience"
            title="Planet Chow"
            description="A scroll-cinematic brand site for a global food culture movement, flying visitors through the festival, the studio, the drop, and the certified marketplace as one continuous world."
            href="/work/planet-chow"
            screens={[
              { src: planetChowOrbit, caption: "Orbit" },
              { src: planetChowFestival, caption: "Festival" },
              { src: planetChowDrop, caption: "The Drop" },
              { src: planetChowCertified, caption: "Certified" },
            ]}
          />
          <WorkListEntry
            eyebrow="Restaurant ordering · web & app"
            title="Mídé Lagos"
            description="A direct-ordering website, iPhone app and staff tools for a Nigerian restaurant in Birmingham, designed to sit inside the restaurant's existing brand."
            href="/work/mide-lagos"
            screens={[
              { src: mideHome, caption: "Home" },
              { src: mideMenu, caption: "Menu" },
              { src: mideOrder, caption: "Order online" },
              { src: mideRewards, caption: "Club Lagos" },
            ]}
          />
          <WorkListEntry
            eyebrow="Artist website"
            title="8Figurez"
            description="The official website for an independent Afrofusion, Afropop and R&B artist, built to send fans to the music and promoters and press to the right door."
            href="/work/8figurez"
            screens={[
              { src: figHome, caption: "Home" },
              { src: figMusic, caption: "Music" },
              { src: figRelease, caption: "Release page" },
              { src: figPress, caption: "Press kit" },
            ]}
          />
          <WorkListEntry
            eyebrow="Agency identity & web"
            title="Revel Exchange"
            description="Identity and website for my own growth and conversion agency, built around a two-line wordmark and a single orange accent."
            href="/work/revel-exchange"
            screens={[
              { src: revelHero, caption: "Home hero" },
              { src: revelProjects, caption: "Projects" },
              { src: revelOrdering, caption: "Restaurant ordering" },
            ]}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
