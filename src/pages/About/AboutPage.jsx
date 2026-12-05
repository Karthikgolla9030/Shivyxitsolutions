import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { CtaBanner } from '../../components/common/CtaBanner';
import { PageHero } from '../../components/sections/PageHero';
import { ABOUT_PRINCIPLES } from '../../data/siteData';

export function AboutPage() {
  useDocumentMeta({
    title: 'About Us — SHIVYX IT SOLUTIONS',
    description:
      'Learn about SHIVYX IT SOLUTIONS, our engineering principles, structured delivery approach, and long-term digital partnership model.',
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        eyebrow="ABOUT SHIVYX IT SOLUTIONS"
        title="Engineering Long-Term Digital Partnerships"
        description="SHIVYX IT SOLUTIONS is an enterprise software engineering and IT services partner helping organizations build, modernize, scale, and maintain reliable digital systems."
        primaryCta={{ label: 'Schedule a Consultation', to: '/contact' }}
        secondaryCta={{ label: 'Explore Services', to: '/services' }}
        image={{
          src: '/assets/images/hero-engineering-team.jpg',
          alt: 'SHIVYX IT SOLUTIONS engineering leadership team',
        }}
      />

      <section
        id="principles"
        className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
          <div data-animate="reveal" className="max-w-3xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              OUR PRINCIPLES
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              How We Deliver Measurable Business Outcomes
            </h2>
          </div>

          <div
            data-animate="stagger-group"
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm lg:gap-gutter-lg items-stretch"
          >
            {ABOUT_PRINCIPLES.map((item) => (
              <article
                key={item.title}
                data-animate="stagger-item"
                className="card-corporate p-gutter-md lg:p-gutter-xl flex items-start gap-gutter-md h-full"
              >
                <span className="hidden lg:inline-flex w-10 h-10 rounded-md bg-ice-surface text-brand-blue items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-corporate-navy">{item.title}</h3>
                  <p className="font-body text-body-sm text-slate-body">
                    <span className="lg:hidden">{item.mobileDescription}</span>
                    <span className="hidden lg:inline">{item.description}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Partner With SHIVYX IT SOLUTIONS"
        description="Connect with our team to discuss your software, cloud, or modernization roadmap."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Schedule a Call"
        secondaryTo="/contact"
      />
    </>
  );
}
