import { Link } from 'react-router-dom';
import { SectionEyebrow } from '../common/SectionEyebrow';
import { Button } from '../common/Button';

export function PageHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
}) {
  return (
    <section
      data-animate="hero"
      className="bg-ice-surface border-b border-border-subtle"
    >
      <div
        className={`max-w-7xl mx-auto px-page-margin lg:px-12 py-section-sm ${
          image ? 'lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center' : 'flex flex-col gap-gutter-sm lg:gap-gutter-md'
        }`}
      >
        <div
          className={
            image
              ? 'lg:col-span-7 flex flex-col gap-gutter-md'
              : 'flex flex-col gap-gutter-sm lg:gap-gutter-md max-w-3xl'
          }
        >
          {breadcrumb && (
            <nav
              aria-label="Breadcrumb"
              className="hidden lg:flex items-center gap-gutter-xs font-label text-label-md text-slate-body"
            >
              {breadcrumb.map((item, idx) => (
                <span key={item.label} className="inline-flex items-center gap-gutter-xs">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {item.to ? (
                    <Link to={item.to} className="hover:text-light-primary transition-colors duration-state-change">
                      {item.label}
                    </Link>
                  ) : (
                    <span className={idx === breadcrumb.length - 1 ? 'text-light-primary' : ''}>
                      {item.label}
                    </span>
                  )}
                </span>
              ))}
            </nav>
          )}

          <div data-hero-eyebrow="">
            <SectionEyebrow label={eyebrow} />
          </div>

          <h1
            data-hero-title=""
            className="font-display text-display-lg-mobile lg:text-display-lg text-corporate-navy text-balance"
          >
            {title}
          </h1>

          <p
            data-hero-desc=""
            className="font-body text-body-sm lg:text-body-lg text-slate-body max-w-prose text-pretty"
          >
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div data-hero-actions="" className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              {primaryCta &&
                (primaryCta.href ? (
                  <Button href={primaryCta.href} variant="primary" fullWidthMobile>
                    {primaryCta.label}
                  </Button>
                ) : (
                  <Button to={primaryCta.to} variant="primary" fullWidthMobile>
                    {primaryCta.label}
                  </Button>
                ))}

              {secondaryCta &&
                (secondaryCta.href ? (
                  <Button
                    href={secondaryCta.href}
                    variant="secondary"
                    className="hidden lg:inline-flex"
                  >
                    {secondaryCta.label}
                  </Button>
                ) : (
                  <Button
                    to={secondaryCta.to}
                    variant="secondary"
                    className="hidden lg:inline-flex"
                  >
                    {secondaryCta.label}
                  </Button>
                ))}
            </div>
          )}
        </div>

        {image && (
          <div className="lg:col-span-5" data-hero-media="">
            <div className="rounded-lg overflow-hidden border border-border-subtle bg-light-surface p-gutter-xs lg:p-gutter-sm">
              <img
                src={image.src}
                alt={image.alt}
                width="1280"
                height="720"
                className="w-full h-44 lg:h-80 object-cover rounded-md"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
