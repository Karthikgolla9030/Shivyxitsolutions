import { useLayoutEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FooterLogo } from '../common/BrandLogo';
import {
  CONTACT_EMAIL,
  INDUSTRIES_NAV_ITEMS,
  SERVICES_NAV_ITEMS,
} from '../../data/navigationData';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const { pathname } = useLocation();
  const footerGridRef = useRef(null);
  const isPrivacy = pathname === '/privacy-policy';
  const isTerms = pathname === '/terms-of-use';

  useLayoutEffect(() => {
    const el = footerGridRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        y: 12,
        opacity: 0,
        duration: 0.45,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 95%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="bg-footer-navy text-on-footer">
      <div
        ref={footerGridRef}
        className="max-w-7xl mx-auto px-page-margin lg:px-12 py-section-sm flex flex-col gap-gutter-lg md:grid md:grid-cols-2 lg:grid-cols-5 md:gap-gutter-xl"
      >
        {/* Column 1: Company Identity */}
        <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md md:col-span-2 lg:col-span-1">
          <div className="hidden md:block">
            <FooterLogo />
          </div>
          <span className="md:hidden font-headline text-title-lg text-on-footer">
            SHIVYX IT SOLUTIONS
          </span>
          <p className="font-body text-body-sm text-ice-container text-pretty">
            SHIVYX IT SOLUTIONS delivers technology services and digital solutions that help businesses innovate, operate efficiently and grow.
          </p>
        </div>

        {/* Mobile Compact 2-Column Links (< 768px) */}
        <div className="grid grid-cols-2 gap-gutter-lg md:hidden">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-md text-on-footer uppercase tracking-wider">
              Services
            </h3>
            <Link to="/services/software-development" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Software Development
            </Link>
            <Link to="/services/web-development" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Web Development
            </Link>
            <Link to="/services/mobile-app-development" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Mobile App Development
            </Link>
            <Link to="/services/cloud-devops" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Cloud &amp; DevOps
            </Link>
            <Link to="/services/ai-automation" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              AI &amp; Automation
            </Link>
            <Link to="/services/digital-marketing" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Digital Marketing
            </Link>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-label text-label-md text-on-footer uppercase tracking-wider">
              Company
            </h3>
            <Link to="/about" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              About Us
            </Link>
            <Link to="/careers" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Careers
            </Link>
            <Link to="/contact" className="font-body text-body-sm text-ice-container hover:text-on-footer">
              Contact Us
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-body text-body-sm text-ice-container hover:text-on-footer pt-gutter-xs break-all"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        {/* Column 2: Services (Tablet & Desktop >= 768px) */}
        <div className="hidden md:flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-on-footer uppercase tracking-wider">
            Services
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-ice-container">
            {SERVICES_NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="hover:text-on-footer transition-colors duration-state-change">
                  {item.label === 'Data Analytics & Business Intelligence'
                    ? 'Data Analytics'
                    : item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Industries (Tablet & Desktop >= 768px) */}
        <div className="hidden md:flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-on-footer uppercase tracking-wider">
            Industries
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-ice-container">
            {INDUSTRIES_NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="hover:text-on-footer transition-colors duration-state-change">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Company (Tablet & Desktop >= 768px) */}
        <div className="hidden md:flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-on-footer uppercase tracking-wider">
            Company
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-ice-container">
            <li>
              <Link to="/about" className="hover:text-on-footer">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/careers" className="hover:text-on-footer">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-on-footer">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 5: Contact Information (Tablet & Desktop >= 768px) */}
        <div className="hidden md:flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-lg text-on-footer uppercase tracking-wider">
            Contact Information
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-ice-container">
            <li className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                mail
              </span>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-on-footer">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="text-ice-container">
              Additional office &amp; phone details available upon consultation request.
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-light-secondary">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 py-gutter-md flex flex-col md:flex-row md:items-center justify-between gap-gutter-xs md:gap-gutter-sm font-body text-body-sm text-ice-container">
          <span>© 2026 SHIVYX IT SOLUTIONS. All rights reserved.</span>
          <div className="flex items-center gap-gutter-md lg:gap-gutter-lg">
            <Link
              to="/privacy-policy"
              className={isPrivacy ? 'text-on-footer underline' : 'hover:text-on-footer'}
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-use"
              className={isTerms ? 'text-on-footer underline' : 'hover:text-on-footer'}
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
