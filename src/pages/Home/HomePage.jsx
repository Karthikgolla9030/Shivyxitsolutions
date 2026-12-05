import { useDocumentMeta } from '../../hooks/useDocumentMeta';
import { CtaBanner } from '../../components/common/CtaBanner';
import { HomeHeroSection } from '../../components/sections/HomeHeroSection';
import { PartnerMetricsSection } from '../../components/sections/PartnerMetricsSection';
import { HomeServicesSection } from '../../components/sections/HomeServicesSection';
import { HomeIndustriesSection } from '../../components/sections/HomeIndustriesSection';
import {
  HomeDeliveryAndFaqSection,
  HomeEcosystemAndWhySection,
} from '../../components/sections/HomeSections';

export function HomePage() {
  useDocumentMeta({
    title: 'SHIVYX IT SOLUTIONS — IT Services & Technology Solutions',
    description:
      'SHIVYX IT SOLUTIONS is an enterprise IT services and software engineering partner helping businesses build, modernize, scale, and maintain reliable digital solutions.',
  });

  return (
    <>
      <HomeHeroSection />
      <PartnerMetricsSection />
      <HomeServicesSection />
      <HomeIndustriesSection />
      <HomeEcosystemAndWhySection />
      <HomeDeliveryAndFaqSection />
      <CtaBanner
        title="Let's Build What's Next Together"
        description="Have a business challenge or a project idea? Let's discuss how SHIVYX IT SOLUTIONS can help you achieve your goals."
        primaryLabel="Contact Us"
        primaryTo="/contact"
        secondaryLabel="Schedule a Call"
        secondaryTo="/contact"
      />
    </>
  );
}
