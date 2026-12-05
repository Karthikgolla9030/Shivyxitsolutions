import { Link } from 'react-router-dom';
import { HOME_SERVICES } from '../../data/siteData';
import { Button } from '../common/Button';
import { SectionEyebrow } from '../common/SectionEyebrow';

export function HomeServicesSection() {
  return (
    <section id="services" className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
        <div
          data-animate="reveal"
          className="max-w-3xl lg:mx-auto lg:text-center flex flex-col lg:items-center gap-gutter-sm"
        >
          <SectionEyebrow label="OUR SERVICES" centered />
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
            End-to-End Technology Services
          </h2>
          <p className="font-body text-body-sm lg:text-body-lg text-slate-body text-pretty">
            From strategy and planning to development and ongoing support, we help businesses build, modernize and manage digital solutions that drive growth.
          </p>
        </div>

        <div
          data-animate="stagger-group"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch"
        >
          {HOME_SERVICES.map((service) => (
            <article
              key={service.number}
              data-animate="stagger-item"
              className="group card-corporate-interactive p-gutter-md lg:p-gutter-xl flex flex-col justify-between gap-gutter-md lg:gap-gutter-lg h-full"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-ice-surface text-brand-blue inline-flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                    <span className="material-symbols-outlined text-title-lg lg:text-headline-md" aria-hidden="true">
                      {service.icon}
                    </span>
                  </span>
                  <span className="font-mono text-mono-sm text-slate-body">{service.number}</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">
                    {service.description}
                  </p>
                </div>
                <ul className="flex flex-col gap-1 lg:gap-gutter-xs pt-gutter-xs">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-gutter-sm lg:pt-gutter-md border-t border-border-subtle">
                <Link
                  to={`/services/${service.slug}`}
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
                <span className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-light-surface border border-border-subtle text-brand-blue inline-flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                  <span className="material-symbols-outlined text-title-lg lg:text-headline-md" aria-hidden="true">
                    smart_toy
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wider">
                  07 · APPLIED AI
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                  AI &amp; Automation
                </h3>
                <p className="font-body text-body-sm text-slate-body">
                  Practical AI-powered solutions, LLM integrations and workflow automation to improve productivity and business operations.
                </p>
              </div>
              <ul className="flex flex-col gap-1 lg:gap-gutter-xs pt-gutter-xs">
                <li className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                  <span>Enterprise LLM &amp; RAG Integrations</span>
                </li>
                <li className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                  <span>Intelligent Workflow Automation</span>
                </li>
                <li className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                  <span>Document &amp; Operations Copilots</span>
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
                <span className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-light-surface border border-border-subtle text-brand-blue inline-flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                  <span className="material-symbols-outlined text-title-lg lg:text-headline-md" aria-hidden="true">
                    campaign
                  </span>
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase tracking-wider">
                  08 · DIGITAL GROWTH
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                  Digital Marketing
                </h3>
                <p className="font-body text-body-sm text-slate-body">
                  Technical SEO, targeted search and social acquisition, conversion funnels, and clear attribution tracking for qualified business growth.
                </p>
              </div>
              <ul className="flex flex-col gap-1 lg:gap-gutter-xs pt-gutter-xs">
                <li className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                  <span>Technical &amp; On-Page SEO</span>
                </li>
                <li className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0" aria-hidden="true" />
                  <span>Performance &amp; Search Campaigns</span>
                </li>
                <li className="flex items-center gap-gutter-xs font-body text-body-sm text-corporate-navy">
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

        <div data-animate="reveal" className="flex justify-center">
          <Button to="/services" variant="primary" fullWidthMobile>
            <span>View All Services</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
