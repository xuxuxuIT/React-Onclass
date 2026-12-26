import { Link } from "react-router-dom";

function LeftSidebar() {
  return (
    <aside className="left-sidebar">
      <nav className="nav-menu">
        <Link to="/" className="nav-item active">
          <span className="nav-icon">⌂</span>
          Home
        </Link>

        <a href="#search" className="nav-item">
          <span className="nav-icon">⌕</span>
          Search
        </a>

        <a href="#activity" className="nav-item">
          <span className="nav-icon">♡</span>
          Activity
        </a>

        <a href="#profile" className="nav-item">
          <span className="nav-icon">◉</span>
          Profile
        </a>
      </nav>
    </aside>
  );
}

export default LeftSidebar;
