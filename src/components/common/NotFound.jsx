import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { SectionEyebrow } from './SectionEyebrow';
import { Button } from './Button';

export function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found — SHIVYX IT SOLUTIONS',
    description: 'The requested page could not be found on SHIVYX IT SOLUTIONS.',
  });

  return (
    <section className="bg-ice-surface border-b border-border-subtle py-section-sm lg:py-section-lg">
      <div className="max-w-4xl mx-auto px-page-margin lg:px-12 flex flex-col items-start gap-gutter-md">
        <SectionEyebrow label="ERROR 404" />
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-corporate-navy">
          Page Not Found
        </h1>
        <p className="font-body text-body-md lg:text-body-lg text-slate-body max-w-prose">
          The page you requested does not exist or has been moved. Use the links below to return to the SHIVYX IT SOLUTIONS homepage or explore our services.
        </p>
        <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <Button to="/" variant="primary">
            Return to Home
          </Button>
          <Button to="/services" variant="secondary">
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
