import { Link } from "react-router-dom";
import homeShot from "../../assets/work/wavehead/home-crop.jpg";

export default function WaveheadTeaser() {
  return (
    <Link to="/work/wavehead" className="project-card project-card--half project-card--link">
      <p className="project-card__label">Wavehead</p>
      <p className="project-card__blurb">
        A website for an audio and radio media agency bold editorial layout,
        motion, and a booking flow that makes the studio's work the hero.
      </p>
      <div className="project-card__frame project-card__frame--image">
        <img src={homeShot} alt="Wavehead, a website for an audio and radio media agency" loading="lazy" />
      </div>
    </Link>
  );
}
