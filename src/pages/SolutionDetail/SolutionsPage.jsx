import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { Button } from '../../components/common/Button';
import { CtaBanner } from '../../components/common/CtaBanner';
import { PageHero } from '../../components/sections/PageHero';
import { SOLUTIONS_CATALOG_ORDER, SOLUTIONS_DATA } from '../../data/solutionsData';

export function SolutionsPage() {
  useDocumentMeta({
    title: 'Solutions — SHIVYX IT SOLUTIONS',
    description:
      'Explore enterprise technology solutions from SHIVYX IT SOLUTIONS including digital transformation, business process automation, enterprise applications, legacy modernization, BI, cloud transformation, and custom software.',
  });

  const gridSolutions = SOLUTIONS_CATALOG_ORDER.slice(0, 6).map((key) => SOLUTIONS_DATA[key]).filter(Boolean);
  const featuredSolution = SOLUTIONS_DATA[SOLUTIONS_CATALOG_ORDER[6]];

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Solutions' }]}
        eyebrow="ENTERPRISE IT SOLUTIONS"
        title="Outcome-Driven Technology Solutions"
        description="Structured software architectures, cloud modernization, and intelligent automation designed to solve complex operational challenges and accelerate business growth."
        primaryCta={{ label: 'Request Solution Proposal', to: '/contact' }}
        secondaryCta={{ label: 'Explore Services', to: '/services' }}
        image={{
          src: '/assets/images/industries-consulting.jpg',
          alt: 'SHIVYX IT SOLUTIONS architects reviewing enterprise solution blueprints',
        }}
      />

      <section
        id="solutions-catalog"
        className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
          <div data-animate="reveal" className="max-w-3xl flex flex-col gap-gutter-sm">
            <span className="hidden lg:inline font-label text-label-md text-light-primary uppercase tracking-wider">
              SOLUTION PORTFOLIO
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Seven Core Enterprise Solutions
            </h2>
            <p className="hidden lg:block font-body text-body-md text-slate-body text-pretty">
              Each solution area addresses real-world operational bottlenecks with clear architectural phases, production deliverables, and long-term support.
            </p>
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch"
          >
            {gridSolutions.map((sol) => (
              <article
                key={sol.slug}
                data-animate="stagger-item"
                className="group card-corporate-interactive p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm lg:gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <span className="hidden lg:inline-flex w-12 h-12 rounded-lg bg-ice-surface text-brand-blue items-center justify-center transition-transform duration-state-change group-hover:scale-105">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        {sol.icon}
                      </span>
                    </span>
                    <h3 className="lg:hidden font-title text-title-md text-corporate-navy">
                      {sol.title}
                    </h3>
                    <span className="font-mono text-mono-sm text-slate-body">{sol.number}</span>
                  </div>
                  <h3 className="hidden lg:block font-title text-title-lg text-corporate-navy">
                    {sol.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">{sol.description}</p>
                  <ul className="hidden lg:flex flex-col gap-1 font-body text-body-sm text-corporate-navy">
                    {sol.deliverablesSummary.map((item) => (
                      <li key={item} className="flex items-start gap-gutter-xs">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-gutter-sm lg:pt-gutter-md border-t border-border-subtle">
                  <Link
                    to={`/solutions/${sol.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider transition-colors duration-state-change"
                  >
                    <span>Explore Solution</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-state-change group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {featuredSolution && (
            <article
              data-animate="reveal"
              className="group bg-ice-container border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-lg items-center hover:border-brand-blue transition-colors duration-state-change"
            >
              <div className="lg:col-span-5 flex items-start gap-gutter-md">
                <span className="hidden lg:inline-flex w-12 h-12 rounded-lg bg-light-surface border border-border-subtle text-brand-blue items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    {featuredSolution.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                    07 · TAILORED ARCHITECTURE
                  </span>
                  <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                    {featuredSolution.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">
                    {featuredSolution.description}
                  </p>
                  <Link
                    to={`/solutions/${featuredSolution.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider pt-gutter-xs transition-colors duration-state-change"
                  >
                    <span>Explore Solution</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-state-change group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
              <ul className="lg:col-span-4 flex flex-col gap-gutter-xs font-body text-body-sm text-corporate-navy">
                {featuredSolution.deliverablesSummary.map((item) => (
                  <li key={item} className="flex items-start gap-gutter-xs">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="lg:col-span-3 flex lg:justify-end">
                <Button to="/contact" variant="primary" fullWidthMobile>
                  <span>Discuss Custom Solution</span>
                </Button>
              </div>
            </article>
          )}
        </div>
      </section>

      <CtaBanner
        title="Ready to Architect Your Technology Solution?"
        description="Speak with SHIVYX IT SOLUTIONS engineers to define scope, architecture, and a clear delivery roadmap."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Schedule a Call"
        secondaryTo="/contact"
      />
    </>
  );
}
