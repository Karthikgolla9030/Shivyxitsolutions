import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { CtaBanner } from '../../components/common/CtaBanner';
import { PageHero } from '../../components/sections/PageHero';
import { ENGAGEMENT_MODELS, SERVICES_CATALOG } from '../../data/siteData';

export function ServicesPage() {
  useDocumentMeta({
    title: 'Services — SHIVYX IT SOLUTIONS',
    description:
      'Explore enterprise software development, web and mobile engineering, cloud DevOps, data analytics, applied AI, and digital marketing services from SHIVYX IT SOLUTIONS.',
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        eyebrow="OUR SERVICES"
        title="Enterprise IT Services Built for Scale"
        description="From custom software architecture, cloud modernization, and applied AI automation to technical digital marketing, SHIVYX IT SOLUTIONS delivers full-lifecycle services tailored to your business goals."
        primaryCta={{ label: 'Schedule a Consultation', to: '/contact' }}
        secondaryCta={{ label: 'Engagement Models', href: '#engagement' }}
        image={{
          src: '/assets/images/services-workspace.jpg',
          alt: 'SHIVYX IT SOLUTIONS enterprise software engineering workspace',
        }}
      />

      <section
        id="services-catalog"
        className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
          <div data-animate="reveal" className="max-w-3xl flex flex-col gap-gutter-sm">
            <span className="hidden lg:inline font-label text-label-md text-light-primary uppercase tracking-wider">
              CAPABILITY CATALOG
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Eight Core Technology &amp; Digital Practices
            </h2>
            <p className="hidden lg:block font-body text-body-md text-slate-body text-pretty">
              Each practice combines dedicated domain architects, modern technology stacks, and structured quality assurance.
            </p>
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch"
          >
            {SERVICES_CATALOG.map((svc) => (
              <article
                key={svc.number}
                data-animate="stagger-item"
                className="group card-corporate-interactive p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-sm lg:gap-gutter-lg h-full"
              >
                <div className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <span className="hidden lg:inline-flex w-12 h-12 rounded-lg bg-ice-surface text-brand-blue items-center justify-center">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        {svc.icon}
                      </span>
                    </span>
                    <h3 className="lg:hidden font-title text-title-md text-corporate-navy">
                      {svc.title}
                    </h3>
                    <span className="font-mono text-mono-sm text-slate-body">{svc.number}</span>
                  </div>
                  <h3 className="hidden lg:block font-title text-title-lg text-corporate-navy">
                    {svc.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">
                    <span className="lg:hidden">{svc.mobileDescription}</span>
                    <span className="hidden lg:inline">{svc.description}</span>
                  </p>
                  <ul className="hidden lg:flex flex-col gap-1 font-body text-body-sm text-corporate-navy">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-gutter-sm lg:pt-gutter-md border-t border-border-subtle">
                  <Link
                    to={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider transition-colors duration-state-change"
                  >
                    <span>Explore Service</span>
                    <span aria-hidden="true" className="transition-transform duration-state-change group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md lg:gap-gutter-lg items-stretch"
          >
            <article
              data-animate="stagger-item"
              className="group bg-ice-container border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md hover:border-brand-blue transition-colors duration-state-change h-full"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="hidden lg:inline-flex w-12 h-12 rounded-lg bg-light-surface border border-border-subtle text-brand-blue items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      smart_toy
                    </span>
                  </span>
                  <h3 className="lg:hidden font-title text-title-md text-corporate-navy">
                    AI &amp; Automation
                  </h3>
                  <span className="font-mono text-mono-sm text-light-primary">07</span>
                </div>
                <span className="hidden lg:inline font-label text-label-md text-light-primary uppercase tracking-wider">
                  07 · APPLIED AI PRACTICE
                </span>
                <h3 className="hidden lg:block font-title text-title-lg text-corporate-navy">
                  AI &amp; Automation
                </h3>
                <p className="font-body text-body-sm text-slate-body">
                  Practical LLM integrations, enterprise knowledge retrieval, and workflow automation with human-in-the-loop governance.
                </p>
                <ul className="hidden lg:flex flex-col gap-1 font-body text-body-sm text-corporate-navy pt-gutter-xs">
                  <li className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                    <span>Enterprise RAG &amp; Document Intelligence</span>
                  </li>
                  <li className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                    <span>Process &amp; Back-Office Automation</span>
                  </li>
                  <li className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                    <span>Private &amp; Compliant Model Deployment</span>
                  </li>
                </ul>
              </div>
              <div className="pt-gutter-sm lg:pt-gutter-md border-t border-border-subtle">
                <Link
                  to="/services/ai-automation"
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider transition-colors duration-state-change"
                >
                  <span>Explore Service</span>
                  <span aria-hidden="true" className="transition-transform duration-state-change group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </article>

            <article
              data-animate="stagger-item"
              className="group bg-ice-container border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md hover:border-brand-blue transition-colors duration-state-change h-full"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="hidden lg:inline-flex w-12 h-12 rounded-lg bg-light-surface border border-border-subtle text-brand-blue items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      campaign
                    </span>
                  </span>
                  <h3 className="lg:hidden font-title text-title-md text-corporate-navy">
                    Digital Marketing
                  </h3>
                  <span className="font-mono text-mono-sm text-light-primary">08</span>
                </div>
                <span className="hidden lg:inline font-label text-label-md text-light-primary uppercase tracking-wider">
                  08 · DIGITAL GROWTH PRACTICE
                </span>
                <h3 className="hidden lg:block font-title text-title-lg text-corporate-navy">
                  Digital Marketing
                </h3>
                <p className="font-body text-body-sm text-slate-body">
                  Technical SEO, search and social acquisition campaigns, conversion optimization, and transparent attribution analytics.
                </p>
                <ul className="hidden lg:flex flex-col gap-1 font-body text-body-sm text-corporate-navy pt-gutter-xs">
                  <li className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                    <span>Technical &amp; On-Page SEO</span>
                  </li>
                  <li className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                    <span>Performance &amp; Search Campaigns</span>
                  </li>
                  <li className="flex items-center gap-gutter-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                    <span>Conversion &amp; Attribution Analytics</span>
                  </li>
                </ul>
              </div>
              <div className="pt-gutter-sm lg:pt-gutter-md border-t border-border-subtle">
                <Link
                  to="/services/digital-marketing"
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-primary hover:text-corporate-navy uppercase tracking-wider transition-colors duration-state-change"
                >
                  <span>Explore Service</span>
                  <span aria-hidden="true" className="transition-transform duration-state-change group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="engagement"
        className="bg-light-surface py-section-sm lg:py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
          <div
            data-animate="reveal"
            className="max-w-3xl lg:mx-auto lg:text-center flex flex-col lg:items-center gap-gutter-sm"
          >
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              ENGAGEMENT MODELS
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Flexible Ways to Partner With Us
            </h2>
            <p className="hidden lg:block font-body text-body-lg text-slate-body text-pretty">
              Choose the collaboration model that aligns with your internal team structure, timeline, and governance needs.
            </p>
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch"
          >
            {ENGAGEMENT_MODELS.map((model) => (
              <article
                key={model.code}
                data-animate="stagger-item"
                className="bg-ice-surface border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                    {model.code}
                  </span>
                  <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                    {model.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">
                    <span className="lg:hidden">{model.mobileDescription}</span>
                    <span className="hidden lg:inline">{model.description}</span>
                  </p>
                </div>
                <ul className="flex flex-col gap-1 pt-gutter-sm border-t border-border-subtle font-body text-body-sm text-corporate-navy">
                  {model.meta.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Discuss Your Technology Roadmap"
        description="Share your goals with our engineering leads and get a structured scope, timeline, and engagement recommendation."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Schedule a Call"
        secondaryTo="/contact"
      />
    </>
  );
}
