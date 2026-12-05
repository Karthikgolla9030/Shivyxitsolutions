import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { CtaBanner } from '../../components/common/CtaBanner';
import { PageHero } from '../../components/sections/PageHero';
import { CAREER_CULTURE, CAREER_ROLES } from '../../data/careersData';
import { CONTACT_EMAIL } from '../../data/navigationData';

export function CareersPage() {
  useDocumentMeta({
    title: 'Careers — SHIVYX IT SOLUTIONS',
    description:
      'Join SHIVYX IT SOLUTIONS. Explore open engineering, cloud architecture, applied AI, and product UI/UX positions.',
  });

  const roleList = Object.values(CAREER_ROLES);

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
        eyebrow="CAREERS AT SHIVYX"
        title="Build Enterprise Systems That Matter"
        description="Join a collaborative team of software architects, cloud engineers, data specialists, and product designers solving real operational challenges for global clients."
        primaryCta={{ label: 'View Open Roles', href: '#open-roles' }}
        secondaryCta={{
          label: 'Send Your Profile',
          href: `mailto:${CONTACT_EMAIL}?subject=Engineering%20Application`,
        }}
        image={{
          src: '/assets/images/hero-engineering-team.jpg',
          alt: 'SHIVYX IT SOLUTIONS engineering team collaborating',
        }}
      />

      <section className="bg-light-surface py-section-sm border-b border-border-subtle">
        <div
          data-animate="stagger-group"
          className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-gutter-sm lg:gap-gutter-lg items-stretch"
        >
          {CAREER_CULTURE.map((item) => (
            <article
              key={item.title}
              data-animate="stagger-item"
              className="bg-ice-surface border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xs lg:gap-gutter-sm h-full"
            >
              <span className="hidden lg:inline-flex w-10 h-10 rounded-md bg-light-surface border border-border-subtle text-brand-blue items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <h2 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                {item.title}
              </h2>
              <p className="font-body text-body-sm text-slate-body text-pretty">
                <span className="lg:hidden">{item.mobileDescription}</span>
                <span className="hidden lg:inline">{item.description}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="open-roles"
        className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 flex flex-col gap-gutter-md lg:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
              OPEN POSITIONS
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-corporate-navy text-balance">
              Current Engineering &amp; Product Openings
            </h2>
          </div>

          <div data-animate="stagger-group" className="flex flex-col gap-gutter-md">
            {roleList.map((role) => (
              <article
                key={role.key}
                data-animate="stagger-item"
                className="group card-corporate-interactive p-gutter-md lg:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-xs md:gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <span className="font-label text-label-sm lg:text-label-md text-light-primary uppercase tracking-wider">
                      {role.category}
                    </span>
                    <span className="font-mono text-mono-sm text-slate-body">
                      · {role.workModel}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md lg:text-title-lg text-corporate-navy">
                    {role.title}
                  </h3>
                  <p className="font-body text-body-sm text-slate-body">
                    <span className="lg:hidden">{role.mobileCardDescription}</span>
                    <span className="hidden lg:inline">{role.cardDescription}</span>
                  </p>
                </div>
                <Link
                  to={`/careers/apply?role=${role.key}`}
                  data-component-id="button-secondary"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="inline-flex items-center justify-center lg:px-gutter-lg lg:py-3 lg:rounded lg:border lg:border-border-subtle lg:bg-light-surface font-label text-label-md lg:text-label-lg text-light-primary lg:text-corporate-navy uppercase lg:normal-case tracking-wider lg:tracking-normal pt-gutter-xs lg:hover:border-brand-blue lg:hover:bg-ice-surface whitespace-nowrap shrink-0"
                >
                  <span className="lg:hidden">Apply Now →</span>
                  <span className="hidden lg:inline">Apply Now</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Don't See Your Exact Role?"
        description="We are always interested in meeting experienced engineers, architects, and QA specialists."
        primaryLabel="Email Your Resume"
        primaryTo={`mailto:${CONTACT_EMAIL}?subject=General%20Careers%20Enquiry`}
        primaryIsExternal
        secondaryLabel="About SHIVYX"
        secondaryTo="/about"
      />
    </>
  );
}
