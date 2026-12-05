import {
  HOME_FAQS,
  PROCESS_STEPS,
  SECURITY_QUALITY_ITEMS,
  TECH_ECOSYSTEM,
  WHY_SHIVYX_ITEMS,
} from '../../data/siteData';
import { FaqAccordion } from '../common/FaqAccordion';
import { SectionEyebrow } from '../common/SectionEyebrow';

export function HomeEcosystemAndWhySection() {
  return (
    <>
      <section id="technology" className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div
            data-animate="reveal"
            className="flex flex-col lg:items-center lg:text-center gap-gutter-sm max-w-2xl lg:mx-auto"
          >
            <SectionEyebrow label="OUR TECHNOLOGY EXPERTISE" centered />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy">
              Technology That Moves Businesses Forward
            </h2>
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch"
          >
            {TECH_ECOSYSTEM.map((group) => (
              <div
                key={group.title}
                data-animate="stagger-item"
                className="border border-border-subtle rounded-md p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm lg:gap-gutter-md bg-light-surface hover:border-brand-blue transition-colors duration-state-change"
              >
                <h3 className="font-title text-title-md text-corporate-navy border-b border-border-subtle pb-gutter-sm">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-gutter-xs lg:gap-gutter-sm">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 lg:px-3 py-1 lg:py-1.5 rounded bg-ice-surface text-corporate-navy font-label text-label-md"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-shivyx" className="bg-ice-surface py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div
            data-animate="reveal"
            className="flex flex-col lg:items-center lg:text-center gap-gutter-sm max-w-2xl lg:mx-auto"
          >
            <SectionEyebrow label="WHY SHIVYX" centered />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy">
              A Technology Partner Focused on Business Growth
            </h2>
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-2 lg:grid-cols-3 gap-gutter-sm sm:gap-gutter-md lg:gap-gutter-xl"
          >
            {WHY_SHIVYX_ITEMS.map((item) => (
              <div
                key={item.number}
                data-animate="stagger-item"
                className="flex flex-col items-center text-center gap-gutter-sm lg:gap-gutter-md bg-light-surface lg:bg-transparent border border-border-subtle lg:border-0 rounded-md lg:rounded-none p-gutter-sm sm:p-gutter-md lg:p-0 min-w-0"
              >
                <div className="relative inline-flex items-center justify-center w-14 h-14 lg:w-20 lg:h-20 rounded-full bg-ice-surface lg:bg-light-surface lg:border lg:border-border-subtle text-brand-blue">
                  <span className="material-symbols-outlined text-title-lg lg:text-headline-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="absolute -top-1 -right-1 w-6 h-6 lg:w-7 lg:h-7 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center tabular-nums">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-title text-[14px] leading-5 sm:text-title-md text-corporate-navy break-words">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-slate-body">
                  <span className="lg:hidden">{item.mobileDescription}</span>
                  <span className="hidden lg:inline">{item.description}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function HomeDeliveryAndFaqSection() {
  return (
    <>
      <section id="process" className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div
            data-animate="reveal"
            className="flex flex-col lg:items-center lg:text-center gap-gutter-sm max-w-2xl lg:mx-auto"
          >
            <SectionEyebrow label="HOW WE WORK" centered />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy">
              From Business Idea to Digital Solution
            </h2>
          </div>

          <div
            data-animate="timeline-group"
            className="flex flex-col gap-gutter-md border-l-2 border-brand-blue pl-gutter-md md:border-l-0 md:pl-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-gutter-lg"
          >
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                data-animate="timeline-step"
                className="flex flex-col gap-1 lg:gap-gutter-sm md:border-t-2 md:border-brand-blue md:pt-gutter-md"
              >
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-title text-title-md text-corporate-navy">
                  {step.title}
                </h3>
                <p className="font-body text-body-sm text-slate-body">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-light-surface py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
          <div data-animate="reveal" className="lg:col-span-4 flex flex-col gap-gutter-sm lg:gap-gutter-md">
            <SectionEyebrow label="SECURITY AND QUALITY" />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Built With Reliability, Security and Quality in Mind
            </h2>
          </div>

          <div
            data-animate="stagger-group"
            className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-md"
          >
            {SECURITY_QUALITY_ITEMS.map((item) => (
              <div
                key={item.title}
                data-animate="stagger-item"
                className="flex items-start gap-gutter-sm lg:gap-gutter-md p-gutter-md rounded border border-border-subtle bg-light-background hover:border-brand-blue transition-colors duration-state-change"
              >
                <span
                  className="material-symbols-outlined text-brand-blue text-title-lg shrink-0"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <div>
                  <h3 className="font-title text-title-md text-corporate-navy">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-ice-surface py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-4xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div data-animate="reveal" className="flex flex-col lg:items-center lg:text-center gap-gutter-sm">
            <SectionEyebrow label="FAQ" centered />
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
