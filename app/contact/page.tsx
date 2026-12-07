import type { Metadata } from 'next';
import ContactSection from '@/components/ContactSection';
import FaqSection from '@/components/FaqSection';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start your project with Falcon Media Agency. Submit your brief, request a custom proposal, or connect via Email and WhatsApp.',
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string; brief?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService = typeof params.service === 'string' ? params.service : '';
  const initialBrief = typeof params.brief === 'string' ? params.brief : '';

  return (
    <div className="pt-20">
      <div className="border-b border-white/[0.08] bg-[#060608] py-10 sm:py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
            New Business &amp; Enquiries
          </p>
          <h1 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white text-balance">
            START YOUR PROJECT
          </h1>
        </div>
      </div>

      <ContactSection
        key={`${initialService}:${initialBrief}`}
        initialService={initialService}
        initialBrief={initialBrief}
      />
      <FaqSection />
    </div>
  );
}
