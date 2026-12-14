import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ButtonLink } from './Button';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const isHomeActive = location.pathname === '/' && location.hash !== '#catalogue';
  const isProductsActive =
    (location.pathname === '/' && location.hash === '#catalogue') ||
    location.pathname.startsWith('/products/');

  const handleProductsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname === '/') {
      const catalogueEl = document.getElementById('catalogue');
      if (catalogueEl) {
        catalogueEl.scrollIntoView({ behavior: 'smooth' });
        if (location.hash !== '#catalogue') {
          window.history.replaceState(null, '', '/#catalogue');
        }
        return;
      }
    }

    navigate('/', { state: { scrollTo: 'catalogue' } });
  };

  return (
    <>
      <div className="top-notice">
        <div className="container">
          <span>
            <strong>Correct Display Systems</strong> — 61 Products Across 7 Categories · Standard,
            Special Order (4 x 10 ft) &amp; Custom Sizes
          </span>
          <span>Manufacturing Confirmation Required on Quotation</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link
            to="/"
            className="brand-link"
            onClick={closeMenu}
            aria-label="Correct Display Systems Home"
          >
            <img
              src="/logo/cds-logo.svg"
              alt="Correct Display Systems"
              className="brand-logo"
            />
          </Link>

          <nav
            id="primary-navigation"
            className={`nav-links ${menuOpen ? 'open' : ''}`}
            aria-label="Primary navigation"
          >
            <NavLink
              to="/"
              end
              className={() => `nav-link ${isHomeActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Home
            </NavLink>

            <NavLink
              to="/about-us"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              About Us
            </NavLink>

            <a
              href="/#catalogue"
              className={`nav-link ${isProductsActive ? 'active' : ''}`}
              onClick={handleProductsClick}
            >
              Products
            </a>

            <NavLink
              to="/get-in-touch"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={closeMenu}
            >
              Get In Touch
            </NavLink>
          </nav>

          <div className="nav-desktop-cta">
            <ButtonLink to="/get-in-touch" variant="primary" size="sm">
              Request Quote
            </ButtonLink>
          </div>

          <button
            type="button"
            className="mobile-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
    </>
  );
};
