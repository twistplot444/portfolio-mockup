import { Link } from "react-router-dom";
import heroShot from "../../assets/work/planet-chow/orbit.png";

export default function PlanetChowTeaser() {
  return (
    <Link to="/work/planet-chow" className="project-card project-card--half project-card--link">
      <p className="project-card__label">Planet Chow</p>
      <div className="project-card__frame project-card__frame--image">
        <img src={heroShot} alt="Planet Chow, a scroll-cinematic brand website for a global food culture movement" loading="lazy" />
      </div>
    </Link>
  );
}
