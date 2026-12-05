import { Link } from 'react-router-dom';
import { HOME_INDUSTRIES } from '../../data/siteData';
import { SectionEyebrow } from '../common/SectionEyebrow';

export function HomeIndustriesSection() {
  return (
    <section id="industries" className="bg-ice-surface py-section-sm lg:py-section-lg border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          <div data-animate="reveal" className="lg:col-span-6 flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <SectionEyebrow label="INDUSTRIES WE SERVE" />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Domain-Focused Solutions Across Industries
            </h2>
            <p className="font-body text-body-sm lg:text-body-lg text-slate-body text-pretty">
              We combine technology expertise with business understanding to deliver practical digital solutions for different industries.
            </p>
          </div>
          <div data-animate="media" className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-border-subtle bg-light-surface p-gutter-xs lg:p-gutter-sm">
              <img
                src="/assets/images/industries-consulting.jpg"
                alt="Industry consultants and engineering leads reviewing client requirements"
                width="1280"
                height="720"
                className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-md"
              />
            </div>
          </div>
        </div>

        <div
          data-animate="stagger-group"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
        >
          {HOME_INDUSTRIES.map((ind) => (
            <article
              key={ind.title}
              data-animate="stagger-item"
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="group card-corporate-interactive rounded-md p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-sm lg:gap-gutter-md h-full"
            >
              <div className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
                <span className="w-9 h-9 lg:w-10 lg:h-10 rounded bg-ice-surface text-brand-blue inline-flex items-center justify-center transition-transform duration-state-change group-hover:scale-105">
                  <span className="material-symbols-outlined text-title-md lg:text-title-lg" aria-hidden="true">
                    {ind.icon}
                  </span>
                </span>
                <h3 className="font-title text-title-md text-corporate-navy">
                  {ind.title}
                </h3>
                {ind.bullets ? (
                  <>
                    <p className="md:hidden font-body text-body-sm text-slate-body">
                      {ind.mobileSummary}
                    </p>
                    <ul className="hidden md:flex font-body text-body-sm text-slate-body flex-col gap-1">
                      {ind.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="font-body text-body-sm text-slate-body">
                    {ind.description}
                  </p>
                )}
              </div>
              <Link
                to={ind.to}
                className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider transition-colors duration-state-change"
              >
                <span>{ind.ctaLabel.replace(/\s*»$/, '')}</span>
                <span aria-hidden="true" className="transition-transform duration-state-change group-hover:translate-x-1">
                  »
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
