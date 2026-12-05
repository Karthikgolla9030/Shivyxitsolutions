import { Link } from 'react-router-dom';
import { MOBILE_NAV_LINKS } from '../../data/navigationData';

export function MobileNavigation({ isOpen, currentPath, onClose }) {
  if (!isOpen) return null;

  const isRouteActive = (path) => {
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };

  return (
    <nav
      id="mobile-drawer"
      aria-label="Mobile navigation"
      className="lg:hidden border-t border-border-subtle bg-light-surface px-page-margin py-gutter-md flex flex-col gap-gutter-xs animate-drawer-enter"
    >
      {MOBILE_NAV_LINKS.map((item) => {
        const active = isRouteActive(item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={`mobile-touch-link font-label text-label-lg py-1.5 ${
              active
                ? 'text-light-primary'
                : 'text-corporate-navy hover:text-light-primary'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
      <Link
        to="/contact"
        onClick={onClose}
        className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg mt-gutter-xs"
      >
        Contact Us
      </Link>
    </nav>
  );
}
