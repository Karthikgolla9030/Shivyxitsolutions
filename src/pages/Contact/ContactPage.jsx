import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { ContactForm } from '../../components/forms/ContactForm';
import { PageHero } from '../../components/sections/PageHero';
import { CONTACT_EMAIL } from '../../data/navigationData';

const NEXT_STEPS = [
  {
    number: '01',
    title: 'Initial Technical Review',
    description:
      'Our solutions lead reviews your requirements within one business day.',
  },
  {
    number: '02',
    title: 'Discovery Consultation',
    description:
      'We align on business goals, system constraints, and timeline priorities.',
  },
  {
    number: '03',
    title: 'Structured Proposal',
    description:
      'You receive a clear architecture plan, milestone roadmap, and engagement options.',
  },
];

export function ContactPage() {
  useDocumentMeta({
    title: 'Contact Us — SHIVYX IT SOLUTIONS',
    description:
      'Schedule a consultation or request an enterprise IT project proposal from SHIVYX IT SOLUTIONS. Direct enquiries: info@shivyxit.com.',
  });

  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        eyebrow="CONTACT & CONSULTATION"
        title="Start a Conversation with Our Engineering Team"
        description="Tell us about your project goals, modernization needs, or schedule a discovery call with SHIVYX IT SOLUTIONS."
      />

      <section id="enquiry-form" className="bg-light-background py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-page-margin lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
          <div data-animate="reveal" className="lg:col-span-7 card-corporate p-gutter-md lg:p-gutter-xl">
            <ContactForm />
          </div>

          <div id="next-steps" data-animate="reveal" className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="card-corporate p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                DIRECT CONTACT
              </span>
              <h2 className="font-headline text-headline-md text-corporate-navy">
                Reach Us Directly
              </h2>
              <div className="flex items-center gap-gutter-sm pt-gutter-xs">
                <span className="w-10 h-10 rounded-md bg-ice-surface text-brand-blue inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    mail
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-slate-body">
                    Business &amp; Engineering Enquiries
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-title text-title-md text-light-primary hover:text-corporate-navy"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
              <p className="font-body text-body-sm text-slate-body pt-gutter-xs border-t border-border-subtle">
                Additional office locations and direct phone details are provided upon consultation request.
              </p>
            </div>

            <div className="bg-ice-surface border border-border-subtle rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-light-primary uppercase tracking-wider">
                WHAT HAPPENS NEXT
              </span>
              <div className="flex flex-col gap-gutter-md">
                {NEXT_STEPS.map((step) => (
                  <div key={step.number} className="flex items-start gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary shrink-0 mt-0.5">
                      {step.number}
                    </span>
                    <div className="flex flex-col">
                      <h3 className="font-title text-title-md text-corporate-navy">{step.title}</h3>
                      <p className="font-body text-body-sm text-slate-body">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
