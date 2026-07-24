import ProjectCaseStudy from "./ProjectCaseStudy";
import WaveheadTeaser from "./WaveheadTeaser";
import PlanetChowTeaser from "./PlanetChowTeaser";

export default function ProjectGrid() {
  return (
    <section className="project-grid">
      <ProjectCaseStudy />
      <div className="project-grid__row">
        <WaveheadTeaser />
        <PlanetChowTeaser />
      </div>
    </section>
  );
}
