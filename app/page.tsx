import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import BrandStatement from '@/components/BrandStatement';
import ServicesShowcase from '@/components/ServicesShowcase';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import WhyUsSection from '@/components/WhyUsSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsSlider from '@/components/TestimonialsSlider';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Falcon Media Agency | We Turn Attention Into Growth',
  description:
    'Creative strategies, powerful digital experiences, and measurable results. Partner with Falcon Media Agency for branding, web, performance, and video.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStatement />
      <ServicesShowcase />
      <PortfolioShowcase limit={4} showViewAllLink />
      <WhyUsSection />
      <ProcessSection showDetailLink />
      <TestimonialsSlider />
      <FaqSection />
      <ContactSection />
    </>
  );
}
