import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageHero } from '../../components/sections/PageHero';
import { CONTACT_EMAIL } from '../../data/navigationData';

export function TermsOfUsePage() {
  useDocumentMeta({
    title: 'Terms of Use — SHIVYX IT SOLUTIONS',
    description:
      'Terms of Use governing access to the SHIVYX IT SOLUTIONS corporate website and informational materials.',
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Terms of Use' }]}
        eyebrow="CORPORATE TERMS"
        title="Terms of Use"
        description="Effective Date: January 1, 2026 · Terms governing your access to the SHIVYX IT SOLUTIONS corporate website and informational materials."
      />

      <section className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <div id="acceptable-use" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                1. Website Purpose &amp; Acceptable Use
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                This website provides an overview of SHIVYX IT SOLUTIONS technology services, industry capabilities, and open career opportunities. You agree to use this site solely for lawful business evaluation, consultation requests, or employment enquiries.
              </p>
            </div>

            <div id="intellectual-property" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                2. Intellectual Property
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                All trademarks, service descriptions, architectural diagrams, and brand assets displayed on this website are the property of SHIVYX IT SOLUTIONS unless otherwise noted and may not be reproduced or redistributed without prior written consent.
              </p>
            </div>

            <div id="engagements" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                3. Project Engagements &amp; Proposals
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                Information on this website does not constitute a binding commercial offer. All software engineering, cloud, data, and advisory engagements are governed exclusively by executed Master Services Agreements (MSA) and Statements of Work (SOW).
              </p>
            </div>

            <div id="contact-terms" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                4. Questions &amp; Legal Notices
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                For questions regarding these Terms of Use, please contact SHIVYX IT SOLUTIONS at{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-light-primary font-label hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-gutter-lg lg:sticky lg:top-28">
            <div className="hidden lg:flex card-corporate p-gutter-lg flex-col gap-gutter-md">
              <h3 className="font-label text-label-md text-light-primary uppercase tracking-wider">
                Sections
              </h3>
              <nav aria-label="Terms sections" className="flex flex-col gap-gutter-xs font-body text-body-sm text-slate-body">
                <a href="#acceptable-use" className="hover:text-light-primary py-1">
                  1. Purpose &amp; Acceptable Use
                </a>
                <a href="#intellectual-property" className="hover:text-light-primary py-1">
                  2. Intellectual Property
                </a>
                <a href="#engagements" className="hover:text-light-primary py-1">
                  3. Project Engagements
                </a>
                <a href="#contact-terms" className="hover:text-light-primary py-1">
                  4. Questions &amp; Notices
                </a>
              </nav>
            </div>

            <div className="bg-ice-surface border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-corporate-navy">Need a Mutual NDA?</h3>
              <p className="font-body text-body-sm text-slate-body">
                We routinely execute mutual NDAs prior to architecture reviews and scoping.
              </p>
              <Link
                to="/contact"
                className="font-label text-label-lg text-light-primary hover:underline"
              >
                Schedule a Consultation →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
