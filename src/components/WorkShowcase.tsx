import { Link } from "react-router-dom";
import { TiltedGridHero, type TiltedGridImage } from "@/components/ui/tilted-grid-hero";

import allMarketLight from "../../assets/work/showcase/all-market-light.jpg";
import allMarketDark from "../../assets/work/showcase/all-market-dark.jpg";
import mideHome from "../../assets/work/mide-lagos/home.jpg";
import mideMenu from "../../assets/work/mide-lagos/menu.jpg";
import mideRewards from "../../assets/work/mide-lagos/rewards.jpg";
import revelOrdering from "../../assets/work/revel/ordering.jpg";
import revelProjects from "../../assets/work/revel/projects.jpg";
import waveheadHome from "../../assets/work/wavehead/home-crop.jpg";
import waveheadAbout from "../../assets/work/wavehead/about-crop.jpg";
import meridianHero from "../../assets/work/meridian/hero.png";
import meridianTrade from "../../assets/work/meridian/trade-terminal.png";
import planetChowOrbit from "../../assets/work/planet-chow/orbit.png";
import planetChowFestival from "../../assets/work/planet-chow/festival.png";
import figHome from "../../assets/work/8figurez/home.jpg";
import figPress from "../../assets/work/8figurez/press.jpg";

// Interleaved so no two neighbouring tiles come from the same project.
const IMAGES: TiltedGridImage[] = [
  { src: mideHome, alt: "Mídé Lagos home page" },
  { src: allMarketLight, alt: "All Market app screens" },
  { src: revelOrdering, alt: "Revel Exchange, The Regulars System page" },
  { src: figHome, alt: "8Figurez artist website home page" },
  { src: waveheadHome, alt: "Wavehead home page" },
  { src: meridianHero, alt: "Meridian landing page" },
  { src: planetChowOrbit, alt: "Planet Chow orbit chapter" },
  { src: mideMenu, alt: "Mídé Lagos menu" },
  { src: allMarketDark, alt: "All Market app screens in dark mode" },
  { src: revelProjects, alt: "Revel Exchange projects section" },
  { src: waveheadAbout, alt: "Wavehead about page" },
  { src: meridianTrade, alt: "Meridian trade terminal" },
  { src: planetChowFestival, alt: "Planet Chow festival chapter" },
  { src: mideRewards, alt: "Mídé Lagos Club Lagos rewards" },
  { src: figPress, alt: "8Figurez press kit" },
];

const PROJECTS = [
  { title: "All Market", href: "/work/all-market" },
  { title: "Mídé Lagos", href: "/work/mide-lagos" },
  { title: "Revel Exchange", href: "/work/revel-exchange" },
  { title: "8Figurez", href: "/work/8figurez" },
  { title: "Wavehead", href: "/work/wavehead" },
  { title: "Meridian", href: "/work/meridian" },
  { title: "Planet Chow", href: "/work/planet-chow" },
];

export default function WorkShowcase() {
  return (
    <section aria-labelledby="work-heading">
      <TiltedGridHero
        images={IMAGES}
        aspectRatio={1.6}
        tileHeight={30}
        axis={54}
        speed={4}
        className="work-showcase"
      >
        <div className="work-showcase__content">
          <h2 id="work-heading" className="section-wordmark">
            Work
          </h2>
          <div className="work-showcase__foot">
            <p className="work-showcase__intro">
              Marketplace apps, restaurant ordering, fintech, artist and brand sites,
              each starting from a brief.
            </p>
            <ul className="work-showcase__links">
              {PROJECTS.map((project) => (
                <li key={project.href}>
                  <Link to={project.href} className="pill pill--outline">
                    {project.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/work" className="pill pill--solid">
                  All work →
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </TiltedGridHero>
    </section>
  );
}
