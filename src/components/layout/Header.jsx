import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeaderLogo } from '../common/BrandLogo';
import { MobileNavigation } from './MobileNavigation';
import {
  INDUSTRIES_NAV_ITEMS,
  SERVICES_NAV_ITEMS,
  SOLUTIONS_NAV_ITEMS,
} from '../../data/navigationData';

function NavDropdown({ label, basePath, items, isActive, openMenu, setOpenMenu }) {
  const isOpen = openMenu === label;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpenMenu(label)}
      onMouseLeave={() => setOpenMenu(null)}
    >
      <button
        type="button"
        onClick={() => setOpenMenu(isOpen ? null : label)}
        className={`inline-flex items-center gap-1 font-label text-label-lg py-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded ${
          isActive
            ? 'text-light-primary border-b-2 border-light-primary rounded-none'
            : 'text-corporate-navy hover:text-light-primary'
        }`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span>{label}</span>
        <span
          className={`material-symbols-outlined text-body-sm transition-transform duration-state-change ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full pt-2 w-72 z-40 animate-dropdown-enter">
          <div className="bg-light-surface border border-border-subtle rounded-md p-gutter-sm flex flex-col gap-1 shadow-sm">
            {items.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpenMenu(null)}
                className="px-3 py-2 rounded text-body-sm text-corporate-navy hover:bg-ice-surface hover:text-light-primary transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-1 pt-1 border-t border-border-subtle">
              <Link
                to={basePath}
                onClick={() => setOpenMenu(null)}
                className="px-3 py-2 rounded font-label text-label-md text-light-primary hover:bg-ice-surface flex items-center justify-between"
              >
                <span>View All {label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinkClass = (active) =>
    `font-label text-label-lg py-1 transition-colors duration-state-change ${
      active
        ? 'text-light-primary border-b-2 border-light-primary'
        : 'text-corporate-navy hover:text-light-primary'
    }`;

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 bg-light-surface border-b border-border-subtle animate-header-enter"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        <HeaderLogo onClick={() => setMobileOpen(false)} />

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-gutter-lg">
          <Link to="/" className={navLinkClass(pathname === '/')}>
            Home
          </Link>

          <NavDropdown
            label="Services"
            basePath="/services"
            items={SERVICES_NAV_ITEMS}
            isActive={pathname.startsWith('/services')}
            openMenu={openDropdown}
            setOpenMenu={setOpenDropdown}
          />

          <NavDropdown
            label="Industries"
            basePath="/industries"
            items={INDUSTRIES_NAV_ITEMS}
            isActive={pathname.startsWith('/industries')}
            openMenu={openDropdown}
            setOpenMenu={setOpenDropdown}
          />

          <NavDropdown
            label="Solutions"
            basePath="/solutions"
            items={SOLUTIONS_NAV_ITEMS}
            isActive={pathname.startsWith('/solutions')}
            openMenu={openDropdown}
            setOpenMenu={setOpenDropdown}
          />

          <Link to="/about" className={navLinkClass(pathname.startsWith('/about'))}>
            About Us
          </Link>
          <Link to="/careers" className={navLinkClass(pathname.startsWith('/careers'))}>
            Careers
          </Link>
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
          <Link
            to="/contact"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-corporate-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 whitespace-nowrap"
          >
            <span>Contact Us</span>
          </Link>
        </div>

        <button
          id="mobile-menu-toggle"
          data-component-id="button-icon"
          data-component-type="button"
          data-component-variant="icon"
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-border-subtle bg-light-surface text-corporate-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      <MobileNavigation
        isOpen={mobileOpen}
        currentPath={pathname}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
