import ProjectCaseStudy from "./ProjectCaseStudy";
import WaveheadTeaser from "./WaveheadTeaser";
import MeridianTeaser from "./MeridianTeaser";

export default function ProjectGrid() {
  return (
    <section className="project-grid">
      <ProjectCaseStudy />
      <div className="project-grid__row">
        <WaveheadTeaser />
        <MeridianTeaser />
      </div>
    </section>
  );
}
