import { PageHero } from '../sections/PageHero';

/**
 * Configurable above-the-fold hero wrapper for Service, Industry, and Solution
 * detail pages, reusing the standardized SHIVYX PageHero design.
 */
export function DetailHero({
  breadcrumb,
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
}) {
  return (
    <PageHero
      breadcrumb={breadcrumb}
      eyebrow={eyebrow}
      title={title}
      description={description}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      image={image}
    />
  );
}
