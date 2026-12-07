import type { Metadata } from 'next';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Explore Falcon Media Agency conceptual demo case studies across branding, digital flagships, video production, and omnichannel campaigns.',
};

export default function WorkPage() {
  return (
    <div className="pt-20">
      <div className="border-b border-white/[0.08] bg-[#060608] py-12 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
            Selected Archive
          </p>
          <h1 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white text-balance">
            SELECTED WORK. REAL IMPACT.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Every project below is a clearly labeled conceptual demo case study showcasing
            our design systems, technical engineering, and campaign architecture.
          </p>
        </div>
      </div>

      <PortfolioShowcase showViewAllLink={false} />
      <ContactSection />
    </div>
  );
}
