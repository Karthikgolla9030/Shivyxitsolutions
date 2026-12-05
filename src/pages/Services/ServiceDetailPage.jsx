import { useParams } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { NotFound } from '../../components/common/NotFound';
import { DetailCTA } from '../../components/detail/DetailCTA';
import { DetailHero } from '../../components/detail/DetailHero';
import { DetailSectionRenderer } from '../../components/detail/DetailSectionRenderer';
import { resolveServiceBySlug } from '../../data/servicesData';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = resolveServiceBySlug(slug);

  useDocumentMeta({
    title: service
      ? `${service.title} — Services — SHIVYX IT SOLUTIONS`
      : 'Service Not Found — SHIVYX IT SOLUTIONS',
    description: service
      ? service.description
      : 'The requested service page could not be found on SHIVYX IT SOLUTIONS.',
  });

  if (!service) {
    return <NotFound />;
  }

  return (
    <>
      <DetailHero
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        eyebrow={`SERVICE PRACTICE · ${service.number}`}
        title={service.title}
        description={service.description}
        primaryCta={{ label: 'Request Service Proposal', to: '/contact' }}
        secondaryCta={service.secondaryCta || { label: 'All Services', to: '/services' }}
        image={{
          src: service.heroImage || '/assets/images/services-workspace.jpg',
          alt: `SHIVYX IT SOLUTIONS ${service.title.toLowerCase()} engineering workspace`,
        }}
      />

      <DetailSectionRenderer sections={service.sections} />

      <DetailCTA
        title={service.ctaTitle}
        description={service.ctaDescription}
        primaryLabel="Request Proposal"
        primaryTo="/contact"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  );
}
