import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { PageHero } from '../../components/sections/PageHero';
import { CONTACT_EMAIL } from '../../data/navigationData';

export function PrivacyPolicyPage() {
  useDocumentMeta({
    title: 'Privacy Policy — SHIVYX IT SOLUTIONS',
    description: 'Privacy Policy and data governance practices of SHIVYX IT SOLUTIONS.',
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
        eyebrow="LEGAL & DATA GOVERNANCE"
        title="Privacy Policy"
        description="Effective Date: January 1, 2026 · SHIVYX IT SOLUTIONS respects your privacy and handles all consultation, recruitment, and business correspondence data with strict confidentiality."
      />

      <section className="bg-light-background py-section-sm lg:py-section-lg border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <div id="information-collected" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                1. Information We Collect
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                When you submit a consultation request, project enquiry, or career application through SHIVYX IT SOLUTIONS, we collect only the details you voluntarily provide—such as your full name, business email address, company name, project requirements, or resume materials.
              </p>
            </div>

            <div id="how-we-use" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                2. How We Use Information
              </h2>
              <ul className="list-disc pl-5 flex flex-col gap-gutter-xs lg:gap-gutter-sm font-body text-body-sm lg:text-body-md text-slate-body marker:text-brand-blue">
                <li>Responding to technical consultation, proposal, and partnership enquiries.</li>
                <li>Evaluating candidate applications for open engineering, cloud, data, and design positions.</li>
                <li>Maintaining operational security, preventing abuse, and fulfilling contractual obligations.</li>
              </ul>
            </div>

            <div id="data-protection" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                3. Data Protection &amp; Retention
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                We do not sell, rent, or trade your personal or business contact information to third parties. Access to enquiry and recruitment records is restricted to authorized SHIVYX IT SOLUTIONS personnel on a need-to-know basis, protected by encrypted transport and least-privilege access controls.
              </p>
            </div>

            <div id="your-rights" className="flex flex-col gap-gutter-xs lg:gap-gutter-sm">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-corporate-navy">
                4. Your Rights &amp; Contact
              </h2>
              <p className="font-body text-body-sm lg:text-body-md text-slate-body max-w-prose text-pretty">
                You may request access to, correction of, or deletion of your submitted contact or candidate records at any time by writing to{' '}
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
              <nav aria-label="Policy sections" className="flex flex-col gap-gutter-xs font-body text-body-sm text-slate-body">
                <a href="#information-collected" className="hover:text-light-primary py-1">
                  1. Information We Collect
                </a>
                <a href="#how-we-use" className="hover:text-light-primary py-1">
                  2. How We Use Information
                </a>
                <a href="#data-protection" className="hover:text-light-primary py-1">
                  3. Data Protection &amp; Retention
                </a>
                <a href="#your-rights" className="hover:text-light-primary py-1">
                  4. Your Rights &amp; Contact
                </a>
              </nav>
            </div>

            <div className="bg-ice-surface border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-corporate-navy">Privacy Enquiries</h3>
              <p className="font-body text-body-sm text-slate-body">
                Questions regarding data handling or NDA-protected project discussions?
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Privacy%20Enquiry`}
                className="font-label text-label-lg text-light-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
