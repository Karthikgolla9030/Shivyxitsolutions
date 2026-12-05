import { useParams } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { NotFound } from '../../components/common/NotFound';
import { DetailCTA } from '../../components/detail/DetailCTA';
import { DetailHero } from '../../components/detail/DetailHero';
import { DetailSectionRenderer } from '../../components/detail/DetailSectionRenderer';
import { resolveIndustryBySlug } from '../../data/industriesData';

export function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = resolveIndustryBySlug(slug);

  useDocumentMeta({
    title: industry
      ? `${industry.title} — Industries — SHIVYX IT SOLUTIONS`
      : 'Industry Not Found — SHIVYX IT SOLUTIONS',
    description: industry
      ? industry.description
      : 'The requested industry page could not be found on SHIVYX IT SOLUTIONS.',
  });

  if (!industry) {
    return <NotFound />;
  }

  return (
    <>
      <DetailHero
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: industry.title },
        ]}
        eyebrow={`INDUSTRY PRACTICE · ${industry.number}`}
        title={industry.title}
        description={industry.description}
        primaryCta={{ label: 'Discuss Industry Solution', to: '/contact' }}
        secondaryCta={industry.secondaryCta || { label: 'All Industries', to: '/industries' }}
        image={{
          src: industry.heroImage || '/assets/images/industries-consulting.jpg',
          alt: `${industry.title} consultants and engineering leads reviewing requirements`,
        }}
      />

      <DetailSectionRenderer sections={industry.sections} />

      <DetailCTA
        title={industry.ctaTitle}
        description={industry.ctaDescription}
        primaryLabel="Schedule Consultation"
        primaryTo="/contact"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
        mobileCompactStack
      />
    </>
  );
}
