import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        threads.
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <a href="#explore">Explore</a>
        <a href="#activity">Activity</a>
      </nav>
    </header>
  );
}

export default Header;
