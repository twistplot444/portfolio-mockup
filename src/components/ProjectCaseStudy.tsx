import { Link } from "react-router-dom";
import searchResultsScreen from "../../assets/work/all-market/search-results.png";
import vendorProfileScreen from "../../assets/work/all-market/vendor-profile.png";
import savedDarkScreen from "../../assets/work/all-market/saved-dark.png";
import checkoutReviewDarkScreen from "../../assets/work/all-market/checkout-review-dark.png";

const SCREENS = [
  { src: searchResultsScreen, caption: "Search results" },
  { src: vendorProfileScreen, caption: "Vendor profile" },
  { src: savedDarkScreen, caption: "Saved (dark)" },
  { src: checkoutReviewDarkScreen, caption: "Checkout review (dark)" },
];

export default function ProjectCaseStudy() {
  return (
    <Link to="/work/all-market" className="project-card project-card--full project-card--link">
      <p className="project-card__label">All Market</p>
      <div className="case-study">
        <div className="case-study__header">
          <div>
            <h3 className="case-study__title">A marketplace for independent makers</h3>
            <p className="case-study__desc">
              End-to-end product design for a two-sided marketplace app from
              browsing and multi-vendor checkout as a buyer, to inventory and
              order management as a seller.
            </p>
          </div>
          <ul className="case-study__tags">
            <li className="case-study__tag">Marketplace app</li>
            <li className="case-study__tag">iOS · Product design</li>
            <li className="case-study__tag">80+ screens</li>
          </ul>
        </div>
        <div className="case-study__screens">
          {SCREENS.map((screen) => (
            <figure className="case-study__screen" key={screen.caption}>
              <img src={screen.src} alt={`All Market — ${screen.caption} screen`} loading="lazy" />
              <figcaption className="case-study__caption">{screen.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Link>
  );
}
