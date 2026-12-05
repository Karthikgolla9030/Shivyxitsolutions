import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { NotFound } from '../components/common/NotFound';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { HomePage } from '../pages/Home/HomePage';
import { ServicesPage } from '../pages/Services/ServicesPage';
import { ServiceDetailPage } from '../pages/Services/ServiceDetailPage';
import { SolutionDetailPage } from '../pages/SolutionDetail/SolutionDetailPage';
import { IndustriesPage } from '../pages/Industries/IndustriesPage';
import { IndustryDetailPage } from '../pages/Industries/IndustryDetailPage';
import { AboutPage } from '../pages/About/AboutPage';
import { CareersPage } from '../pages/Careers/CareersPage';
import { RoleApplicationPage } from '../pages/RoleApplication/RoleApplicationPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { PrivacyPolicyPage } from '../pages/PrivacyPolicy/PrivacyPolicyPage';
import { TermsOfUsePage } from '../pages/TermsOfUse/TermsOfUsePage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/solutions" element={<SolutionDetailPage />} />
          <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/industries/:slug" element={<IndustryDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/apply" element={<RoleApplicationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-use" element={<TermsOfUsePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
