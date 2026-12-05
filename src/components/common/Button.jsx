import { Link } from 'react-router-dom';

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded font-label text-[13px] sm:text-label-lg text-center transition-[background-color,border-color,color,transform,box-shadow] duration-state-change ease-state-change active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer';

const VARIANT_CLASSES = {
  primary:
    'bg-light-primary text-light-on-primary hover:bg-corporate-navy disabled:opacity-60',
  secondary:
    'border border-border-subtle bg-light-surface text-corporate-navy hover:border-brand-blue hover:bg-ice-container',
};

export function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  fullWidthMobile = false,
  className = '',
  ...props
}) {
  const widthClass = fullWidthMobile ? 'w-full lg:w-auto' : '';
  const paddingClass = 'px-3 sm:px-gutter-lg py-2.5 lg:py-3';
  const combined = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${paddingClass} ${widthClass} ${className}`.trim();

  if (to) {
    return (
      <Link
        to={to}
        data-component-id={`button-${variant}`}
        data-component-type="button"
        data-component-variant={variant}
        className={combined}
        {...props}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        data-component-id={`button-${variant}`}
        data-component-type="button"
        data-component-variant={variant}
        className={combined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      data-component-id={`button-${variant}`}
      data-component-type="button"
      data-component-variant={variant}
      className={combined}
      {...props}
    >
      {children}
    </button>
  );
}
