import { Button } from '../common/Button';
import { SectionEyebrow } from '../common/SectionEyebrow';

export function HomeHeroSection() {
  return (
    <section
      data-animate="hero"
      className="bg-ice-surface border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 py-section-sm lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
          <div data-hero-eyebrow="">
            <SectionEyebrow label="IT SERVICES & TECHNOLOGY SOLUTIONS" />
          </div>
          <h1
            data-hero-title=""
            className="font-display text-display-lg-mobile lg:text-display-lg text-corporate-navy text-balance"
          >
            Building Digital Solutions for Real Business Impact.
          </h1>
          <p
            data-hero-desc=""
            className="font-body text-body-sm lg:text-body-lg text-slate-body max-w-prose text-pretty"
          >
            We help businesses transform ideas into reliable digital solutions through software engineering, modern technologies and business-focused IT services.
          </p>
          <div data-hero-actions="" className="pt-gutter-xs">
            {/* Mobile Stacked Hero CTAs (< 768px): Tight horizontal fit, left-aligned text, equal height, Schedule a Call slightly wider */}
            <div className="flex flex-col items-start gap-2.5 md:hidden">
              <Button
                to="/contact"
                variant="primary"
                className="w-[180px] min-h-[40px] !justify-start !text-left !px-4 !py-2 border border-transparent"
              >
                <span>Schedule a Call</span>
              </Button>
              <Button
                to="/services"
                variant="secondary"
                className="w-auto min-h-[40px] !justify-start !text-left !px-4 !py-2"
              >
                <span>Explore Our Services</span>
              </Button>
            </div>

            {/* Tablet & Desktop Hero CTAs (>= 768px): Preserved original order and dimensions */}
            <div className="hidden md:flex md:flex-wrap items-center gap-gutter-md">
              <Button to="/services" variant="primary">
                <span>Explore Our Services</span>
              </Button>
              <Button to="/contact" variant="secondary">
                <span>Schedule a Call</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6" data-hero-media="">
          <div className="rounded-lg overflow-hidden border border-border-subtle bg-light-surface p-gutter-xs lg:p-gutter-sm">
            <img
              src="/assets/images/hero-engineering-team.jpg"
              alt="SHIVYX IT SOLUTIONS software engineering team collaborating on enterprise architecture"
              width="1280"
              height="720"
              className="w-full h-44 sm:h-64 lg:h-96 object-cover rounded-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
