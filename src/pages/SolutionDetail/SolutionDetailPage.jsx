import { useParams, useSearchParams } from 'react-router-dom';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { DetailCTA } from '../../components/detail/DetailCTA';
import { DetailHero } from '../../components/detail/DetailHero';
import { DetailSectionRenderer } from '../../components/detail/DetailSectionRenderer';
import { resolveSolutionByKey } from '../../data/solutionsData';
import { SolutionsPage } from './SolutionsPage';

export function SolutionDetailPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const topicKey = slug || searchParams.get('topic');
  const solution = resolveSolutionByKey(topicKey);

  if (!solution) {
    return <SolutionsPage />;
  }

  return <SolutionDetailContent solution={solution} />;
}

function SolutionDetailContent({ solution }) {
  useDocumentMeta({
    title: `${solution.title} — Solutions — SHIVYX IT SOLUTIONS`,
    description: solution.description,
  });

  return (
    <>
      <DetailHero
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Solutions', to: '/solutions' },
          { label: solution.title },
        ]}
        eyebrow={`ENTERPRISE SOLUTION · ${solution.number}`}
        title={solution.title}
        description={solution.description}
        primaryCta={{ label: 'Request Solution Proposal', to: '/contact' }}
        secondaryCta={solution.secondaryCta || { label: 'All Solutions', to: '/solutions' }}
        image={{
          src: solution.heroImage || '/assets/images/industries-consulting.jpg',
          alt: `Enterprise architects reviewing ${solution.title.toLowerCase()} blueprint`,
        }}
      />

      <DetailSectionRenderer sections={solution.sections} />

      <DetailCTA
        title={solution.ctaTitle}
        description={solution.ctaDescription}
        primaryLabel="Schedule Review"
        primaryTo="/contact"
        secondaryLabel="Contact Us"
        secondaryTo="/contact"
      />
    </>
  );
}
