import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data/products';
import { ButtonLink } from './Button';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleCatalogueScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (location.pathname === '/') {
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/', { state: { scrollTo: 'catalogue' } });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>Correct Display Systems</h4>
            <p className="m-0 mb-3 text-sm leading-relaxed text-[#D4D4D4]">
              Supplier of 61 writing boards, stand-mounted boards, notice and display cases,
              sliding aluminium channel systems, glass and acrylic boards, office planners, and
              board accessories.
            </p>
            <p className="m-0 text-xs text-[#A3A3A3]">
              Standard sizes through 4 x 8 ft · 4 x 10 ft Special Order · Custom sizes subject to
              manufacturing confirmation.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about-us">About Us</Link>
              </li>
              <li>
                <a href="/#catalogue" onClick={handleCatalogueScroll}>
                  Products (61)
                </a>
              </li>
              <li>
                <Link to="/get-in-touch">Get In Touch</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Product Categories (07)</h4>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/?category=${encodeURIComponent(cat.name)}#catalogue`}
                    state={{ scrollTo: 'catalogue' }}
                  >
                    {cat.number}. {cat.name} ({cat.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Specification Notice</h4>
            <p className="m-0 mb-4 text-sm leading-relaxed text-[#D4D4D4]">
              Listed dimensions and variants are suggested catalogue selections and remain subject
              to manufacturing sign-off on material, magnetic property, stand strength, and
              availability.
            </p>
            <ButtonLink to="/get-in-touch" variant="primary" size="sm">
              Submit Enquiry
            </ButtonLink>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Correct Display Systems. All rights reserved.</span>
          <span>
            Reference visuals shown are AI-generated mockups; replace with approved product
            photographs before public publication.
          </span>
        </div>
      </div>
    </footer>
  );
};
