import { CtaBanner } from '../common/CtaBanner';

/**
 * Topic-specific closing CTA section built directly on CtaBanner.
 */
export function DetailCTA({
  title,
  description,
  primaryLabel = 'Schedule Consultation',
  primaryTo = '/contact',
  secondaryLabel = 'Contact Us',
  secondaryTo = '/contact',
  mobileCompactStack = false,
}) {
  return (
    <CtaBanner
      title={title}
      description={description}
      primaryLabel={primaryLabel}
      primaryTo={primaryTo}
      secondaryLabel={secondaryLabel}
      secondaryTo={secondaryTo}
      mobileCompactStack={mobileCompactStack}
    />
  );
}
