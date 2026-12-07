import { NavLink, Link } from 'react-router-dom';

export default function Navbar({ totalSongs }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-badge">KM</span>
          <span>Kodigo Music</span>
        </Link>

        <nav className="nav-links" aria-label="Navegación principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/biblioteca"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Biblioteca ({totalSongs})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
