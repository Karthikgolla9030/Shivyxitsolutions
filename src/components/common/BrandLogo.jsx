import { Link } from 'react-router-dom';

export function HeaderLogo({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded"
    >
      <img
        src="/assets/logos/shivyx-logo.svg"
        alt=""
        width="40"
        height="40"
        aria-hidden="true"
        className="w-9 h-9 lg:w-10 lg:h-10 rounded-lg shrink-0 object-contain"
      />
      <div className="flex flex-col">
        <span className="font-headline text-title-md lg:text-title-lg text-corporate-navy leading-none">
          SHIVYX
        </span>
        <span className="font-label text-label-md text-light-primary tracking-wider uppercase">
          IT SOLUTIONS
        </span>
      </div>
    </Link>
  );
}

export function FooterLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-gutter-sm w-fit rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
    >
      <img
        src="/assets/logos/shivyx-logo-footer.svg"
        alt=""
        width="36"
        height="36"
        aria-hidden="true"
        className="w-9 h-9 rounded-lg shrink-0 object-contain"
      />
      <div className="flex flex-col">
        <span className="font-headline text-title-md text-on-footer leading-none">
          SHIVYX
        </span>
        <span className="font-label text-label-md text-ice-container tracking-wider uppercase">
          IT SOLUTIONS
        </span>
      </div>
    </Link>
  );
}
