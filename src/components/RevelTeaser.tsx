import { Link } from "react-router-dom";
import orderingShot from "../../assets/work/revel/ordering.jpg";

export default function RevelTeaser() {
  return (
    <Link to="/work/revel-exchange" className="project-card project-card--half project-card--link">
      <p className="project-card__label">Revel Exchange</p>
      <p className="project-card__blurb">
        Identity and website for my growth and conversion agency, including
        the product page for The Regulars System, its restaurant ordering app.
      </p>
      <div className="project-card__frame project-card__frame--image">
        <img src={orderingShot} alt="Revel Exchange, The Regulars System product page" loading="lazy" />
      </div>
    </Link>
  );
}
