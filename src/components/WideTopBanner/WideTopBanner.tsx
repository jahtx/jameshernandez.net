import React, { useState, useEffect, useRef } from 'react';
import JHLogo from 'assets/JH-logo.svg';
import DarkStateToggle from 'components/DarkStateToggle';
import './WideTopBanner.scss';

interface WideTopBannerDataProps {
  menuItem: string;
  url: string;
}

const WideTopBannerData: WideTopBannerDataProps[] = [
  { menuItem: 'Home', url: '/' },
  { menuItem: 'Search', url: '/search' },
  { menuItem: 'Contact', url: '/contact' },
  { menuItem: 'Portfolio', url: '/portfolio' },
  { menuItem: 'Résumé', url: '/resume' },
  { menuItem: 'Blog', url: '/blog' },
];

const WideTopBanner: React.FC = () => {
  const [isActive, setActive] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActive(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActive(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="WideTopBannerExpanded">
      <div className="container-wide">
        <div className="WideTopBanner d-flex align-items-center justify-content-between">
          <div className="WideTopBanner__first d-flex align-items-center">
            <h1 className="p-0 m-0 d-flex align-items-center">
              <a
                aria-label="James Hernandez Website"
                className="d-flex align-items-center"
                href="/"
              >
                <JHLogo aria-hidden="true" className="jhBannerLogo" />
              </a>
            </h1>
          </div>

          <nav
            className="adNav d-flex align-items-center"
            ref={menuRef}
            aria-label="Main"
          >
            <ul className="adNav__list">
              {WideTopBannerData.map((item) => (
                <li className="d-inline-block" key={item.url}>
                  <a href={item.url}>{item.menuItem}</a>
                </li>
              ))}
            </ul>

            <DarkStateToggle />

            <div className="adNavAnchor position-relative align-items-center">
              <button
                type="button"
                className={`hamburger hamburger--spin ${
                  isActive ? 'is-active' : ''
                }`}
                onClick={() => setActive((previous) => !previous)}
                aria-label={
                  isActive ? 'Close Navigation Menu' : 'Show Navigation Menu'
                }
                id="menubutton"
                aria-expanded={isActive}
                aria-controls="mobileMenu"
              >
                <span className="adNavHam hamburger-box">
                  <span className="hamburger-inner" />
                </span>
              </button>

              <ul
                className={`adNavDrop position-absolute list-unstyled user-select-none ${
                  isActive ? 'adNavDrop--show' : ''
                }`}
                id="mobileMenu"
                aria-labelledby="menubutton"
                hidden={!isActive}
              >
                {WideTopBannerData.map((item) => (
                  <li key={item.url}>
                    <a
                      className="d-block"
                      href={item.url}
                      onClick={() => setActive(false)}
                    >
                      {item.menuItem}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default WideTopBanner;
