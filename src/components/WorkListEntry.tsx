import { Link } from "react-router-dom";
import ScreensRow from "./casestudy/ScreensRow";

type Screen = {
  src: string;
  caption: string;
};

type WorkListEntryProps = {
  eyebrow: string;
  title: string;
  description: string;
  screens: Screen[];
  href: string;
};

export default function WorkListEntry({ eyebrow, title, description, screens, href }: WorkListEntryProps) {
  return (
    <Link to={href} className="work-entry">
      <div className="work-entry__header">
        <div>
          <p className="cs-eyebrow">{eyebrow}</p>
          <h2 className="work-entry__title">{title}</h2>
          <p className="work-entry__desc">{description}</p>
        </div>
        <span className="work-entry__link">View case study →</span>
      </div>
      <ScreensRow screens={screens} project={title} />
    </Link>
  );
}
