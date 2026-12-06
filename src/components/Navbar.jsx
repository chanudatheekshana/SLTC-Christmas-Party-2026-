import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MenuIcon, TicketIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'Home', hash: 'home' },
  { label: 'About', hash: 'about' },
  { label: 'Gravity', hash: 'band' },
  { label: 'Artists', hash: 'artists' },
  { label: 'Schedule', hash: 'schedule' },
  { label: 'Gallery', hash: 'gallery' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionNav = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate(`/#${hash}`);
      return;
    }

    if (hash === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
      return;
    }

    const target = document.getElementById(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${hash}`);
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="/#home"
          className="brand-link"
          onClick={(e) => handleSectionNav(e, 'home')}
          aria-label="SLTC Christmas Party 2026 Home"
        >
          <picture>
            <source srcSet="/images/logo-180.avif" type="image/avif" />
            <source srcSet="/images/logo-180.webp" type="image/webp" />
            <img
              src="/images/logo-180.webp"
              alt="SLTC Christmas After Dark Logo"
              width="64"
              height="42"
              className="brand-logo-img"
            />
          </picture>
          <span className="brand-text">
            <span className="brand-title">SLTC Christmas</span>
            <span className="brand-sub">After Dark 2026</span>
          </span>
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <a
                  href={`/#${item.hash}`}
                  className={`nav-link ${
                    location.pathname === '/' && location.hash === `#${item.hash}` ? 'active' : ''
                  }`}
                  onClick={(e) => handleSectionNav(e, item.hash)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link
            to="/tickets"
            className="btn-pill btn-primary nav-cta-desktop"
            onClick={() => setMenuOpen(false)}
          >
            <TicketIcon size={16} />
            <span>Get Ticket</span>
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.hash}
              href={`/#${item.hash}`}
              className="mobile-nav-link"
              onClick={(e) => handleSectionNav(e, item.hash)}
            >
              {item.label}
            </a>
          ))}
          <Link
            to="/tickets"
            className="btn-pill btn-primary"
            style={{ marginTop: '8px', width: '100%' }}
            onClick={() => setMenuOpen(false)}
          >
            <TicketIcon size={16} />
            <span>Get Ticket</span>
          </Link>
        </nav>
      )}
    </header>
  );
}
