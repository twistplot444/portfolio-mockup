import { Link } from "react-router-dom";
import heroShot from "../../assets/work/meridian/hero.png";

export default function MeridianTeaser() {
  return (
    <Link to="/work/meridian" className="project-card project-card--half project-card--link">
      <p className="project-card__label">Meridian</p>
      <div className="project-card__frame project-card__frame--image">
        <img src={heroShot} alt="Meridian, a website and product design for a crypto exchange" loading="lazy" />
      </div>
    </Link>
  );
}
