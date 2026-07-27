import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <header className="nav">
      <nav className="nav__links">
        <Link to="/work" className="pill pill--outline">
          Work
        </Link>
        <Link to="/store" className="pill pill--outline">
          Store
        </Link>
        <Link to="/about" className="pill pill--outline">
          About
        </Link>
      </nav>
      <Link to="/" className="nav__name">
        Bolutife Bankole
      </Link>
      <a href="mailto:hello@bolutifebankole.com" className="pill pill--solid">
        Get in touch
      </a>
    </header>
  );
}
