import { useState } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import SkillModal from "../components/SkillModal";
import { SKILL_MODALS } from "../data/skillModals";
import aboutFigurine from "../../assets/about-figurine.png";

const SKILLS = [
  "Web Design & Development",
  "UX Research",
  "User Interface Design",
  "SEO & Digital Marketing",
];

export default function About() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <>
      <NavBar />
      <main className="about-page">
        <div className="about-stage">
          <h1 className="section-wordmark">About</h1>
          <img
            className="about-figurine"
            src={aboutFigurine}
            alt="A 3D figurine of Bolutife Bankole"
          />
        </div>

        <section className="about-intro">
          <p className="about-intro__lede">
            I'm Bolutife Bankole, a product designer who likes making the
            complicated feel obvious.
          </p>
          <p className="cs-prose">
            I've spent more than five years teaming up with founders,
            engineers, and other designers to take products from a rough idea
            to something people actually enjoy using. Most of that time has
            lived at the intersection of research and craft understanding
            why a flow is confusing before redrawing a single pixel, then not
            stopping until the pixels are right too.
          </p>
          <p className="cs-prose">
            Lately that's meant marketplace apps, trading platforms, and
            agency sites different industries, same questions: who is this
            for, what are they actually trying to do, and where does the
            interface get in their way. I care as much about the token that
            never gets touched again as I do about the hero screen everyone
            screenshots.
          </p>
          <p className="cs-prose">
            Outside of client work, I'm usually deep in a side project, a new
            typeface, or figuring out how something I use every day could
            work better. I love taking ideas from zero to one, which often
            means rolling up my sleeves to build out websites and optimize
            them for search engines.
          </p>
        </section>

        <section className="about-skills" aria-label="Skills">
          <h2 className="about-skills__heading">Skills</h2>
          <ul className="about-skills__list">
            {SKILLS.map((skill) => (
              <li key={skill}>
                <button
                  type="button"
                  className="skill-pill skill-pill--button"
                  onClick={() => setActiveSkill(skill)}
                >
                  {skill}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="cs-cta">
          <a href="mailto:hello@bolutifebankole.com" className="pill pill--solid">
            Get in touch
          </a>
        </div>
      </main>
      <Footer />
      {activeSkill && (
        <SkillModal
          content={SKILL_MODALS[activeSkill]}
          onClose={() => setActiveSkill(null)}
        />
      )}
    </>
  );
}
