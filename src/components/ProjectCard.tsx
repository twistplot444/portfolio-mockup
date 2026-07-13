import DeviceMockup from "./DeviceMockup";

type ProjectCardProps = {
  variant: "tablet" | "phone";
  size?: "full" | "half";
};

export default function ProjectCard({ variant, size = "half" }: ProjectCardProps) {
  return (
    <div className={`project-card project-card--${size}`}>
      <p className="project-card__label">Project name</p>
      <div className="project-card__frame">
        <DeviceMockup variant={variant} />
      </div>
    </div>
  );
}
