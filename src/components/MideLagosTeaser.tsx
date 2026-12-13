import { Link } from "react-router-dom";
import homeShot from "../../assets/work/mide-lagos/home.jpg";

export default function MideLagosTeaser() {
  return (
    <Link to="/work/mide-lagos" className="project-card project-card--half project-card--link">
      <p className="project-card__label">Mídé Lagos</p>
      <p className="project-card__blurb">
        A direct-ordering website, iPhone app and staff tools for a Nigerian
        restaurant in Birmingham, designed inside the restaurant's own brand.
      </p>
      <div className="project-card__frame project-card__frame--image">
        <img src={homeShot} alt="Mídé Lagos, the restaurant's direct-ordering website" loading="lazy" />
      </div>
    </Link>
  );
}
