import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { ButtonLink } from './Button';

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  const closeAllMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setMobileCatsOpen(false);
  };

  useEffect(() => {
    closeAllMenus();
  }, [location.pathname]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isProductsSectionActive = location.pathname.startsWith('/products');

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
            onClick={closeAllMenus}
            aria-label="Correct Display Systems Home"
          >
            <img
              src="/logo/cds-logo.svg"
              alt="Correct Display Systems"
              className="brand-logo"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            id="primary-navigation"
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              About Us
            </NavLink>

            {/* Products Link + Category Dropdown */}
            <div
              ref={dropdownRef}
              className="relative flex items-center"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <NavLink
                to="/products"
                className={() =>
                  `nav-link rounded-r-none ${isProductsSectionActive ? 'active' : ''}`
                }
              >
                Products
              </NavLink>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                aria-label="Toggle product categories menu"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`px-2 py-2.5 border border-l-0 rounded-r-[4px] cursor-pointer transition-colors ${
                  isProductsSectionActive
                    ? 'bg-[#E5F5FC] border-[#87CEEB] text-[#111111]'
                    : 'bg-white border-transparent hover:bg-[#F2FAFD] hover:border-[#B9E2F5] text-[#111111]'
                }`}
              >
                <ChevronDown
                  size={15}
                  className={dropdownOpen ? 'rotate-180' : ''}
                />
              </button>

              {dropdownOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full pt-1.5 w-80 z-50"
                >
                  <div className="bg-white border border-[#E2E2E2] border-t-[3px] border-t-[#87CEEB] rounded-md shadow-lg py-2">
                    <Link
                      to="/products"
                      role="menuitem"
                      onClick={closeAllMenus}
                      className="flex items-center justify-between px-4 py-2.5 text-sm font-bold text-[#111111] hover:bg-[#F2FAFD] border-b border-[#E2E2E2]"
                    >
                      <span>All Products Catalogue</span>
                      <span className="text-xs px-2 py-0.5 rounded-sm bg-[#87CEEB] text-[#111111]">
                        61
                      </span>
                    </Link>

                    <div className="py-1">
                      {CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products/category/${cat.id}`}
                          role="menuitem"
                          onClick={closeAllMenus}
                          className="flex items-center justify-between px-4 py-2 text-sm text-[#111111] hover:bg-[#F2FAFD] transition-colors"
                        >
                          <span className="font-medium">
                            {cat.number}. {cat.name}
                          </span>
                          <span className="text-xs font-semibold text-[#666666]">
                            {cat.count}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Get In Touch
            </NavLink>
          </nav>

          <div className="hidden lg:block">
            <ButtonLink to="/contact" variant="primary" size="sm">
              Request Quote
            </ButtonLink>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-white border border-[#E2E2E2] rounded-[4px] cursor-pointer text-[#111111] hover:bg-[#F2FAFD] hover:border-[#87CEEB]"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Hamburger Drawer */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-[#E2E2E2] px-4 py-4 shadow-md"
          >
            <div className="container flex flex-col gap-1.5">
              <NavLink
                to="/"
                end
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeAllMenus}
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeAllMenus}
              >
                About Us
              </NavLink>

              <div className="flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <NavLink
                    to="/products"
                    className={() =>
                      `nav-link flex-1 ${isProductsSectionActive ? 'active' : ''}`
                    }
                    onClick={closeAllMenus}
                  >
                    Products (61)
                  </NavLink>
                  <button
                    type="button"
                    aria-expanded={mobileCatsOpen}
                    aria-label="Expand product categories"
                    onClick={() => setMobileCatsOpen((prev) => !prev)}
                    className="px-3 py-2 border border-[#E2E2E2] rounded-[4px] bg-[#F8F9FA] text-[#111111]"
                  >
                    <ChevronDown
                      size={16}
                      className={mobileCatsOpen ? 'rotate-180' : ''}
                    />
                  </button>
                </div>

                {mobileCatsOpen && (
                  <div className="mt-1.5 ml-3 pl-3 border-l-2 border-[#87CEEB] flex flex-col gap-1">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        to={`/products/category/${cat.id}`}
                        onClick={closeAllMenus}
                        className="py-1.5 px-2 text-sm text-[#333333] hover:bg-[#F2FAFD] rounded-sm flex items-center justify-between"
                      >
                        <span>
                          {cat.number}. {cat.name}
                        </span>
                        <span className="text-xs text-[#666666]">({cat.count})</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/contact"
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={closeAllMenus}
              >
                Get In Touch
              </NavLink>

              <div className="pt-2 mt-1 border-t border-[#E2E2E2]">
                <ButtonLink
                  to="/contact"
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={closeAllMenus}
                >
                  Request Quote
                </ButtonLink>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
};
