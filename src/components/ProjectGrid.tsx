import ProjectCaseStudy from "./ProjectCaseStudy";
import WaveheadTeaser from "./WaveheadTeaser";
import PlanetChowTeaser from "./PlanetChowTeaser";
import MideLagosTeaser from "./MideLagosTeaser";
import RevelTeaser from "./RevelTeaser";

export default function ProjectGrid() {
  return (
    <section className="project-grid">
      <ProjectCaseStudy />
      <div className="project-grid__row">
        <WaveheadTeaser />
        <PlanetChowTeaser />
      </div>
      <div className="project-grid__row">
        <MideLagosTeaser />
        <RevelTeaser />
      </div>
    </section>
  );
}
