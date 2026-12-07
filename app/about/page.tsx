import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_IMAGES } from '@/lib/data';
import WhyUsSection from '@/components/WhyUsSection';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn how Falcon Media Agency combines Swiss design precision, strategy, technology, and data to build enduring brands.',
};

const STUDIO_PILLARS = [
  {
    number: '01',
    title: 'Swiss Design Discipline',
    body: 'Every layout, typographic scale, and visual identity is constructed on clear architectural proportions so your brand communicates authority immediately.',
  },
  {
    number: '02',
    title: 'Commercial Rigor',
    body: 'Beauty without conversion is decoration. We align creative direction directly with acquisition efficiency, buyer clarity, and pipeline velocity.',
  },
  {
    number: '03',
    title: 'Integrated Makers',
    body: 'Brand strategists, performance buyers, web engineers, and filmmakers collaborate inside one cohesive studio—eliminating fragmented handoffs.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      <section className="border-b border-white/[0.08] bg-[#060608] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              About Falcon Media
            </p>
            <h1 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white text-balance">
              NOT JUST AN AGENCY. YOUR GROWTH PARTNER.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
              We combine creativity, strategy, technology and data to build brands that
              stand out and businesses that grow. Our studio exists for ambitious founders
              and marketing leaders who refuse to settle for generic templates.
            </p>
          </div>

          {/* Architectural Studio Showcase */}
          <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12]">
            <Image
              src={STUDIO_IMAGES.studioAbout}
              alt="Falcon Media architectural creative studio environment"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/80 via-transparent to-transparent"
            />
            <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <p className="text-sm font-medium text-white">
                Ideas That Fly. Strategies That Scale.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
              >
                <span>Explore Our 7 Disciplines</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-3 lg:gap-8">
            {STUDIO_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-xl border border-white/10 bg-[#0d0d12] p-5 sm:p-6 lg:p-7"
              >
                <span className="font-mono-tabular text-xs font-semibold text-blue-400">
                  {pillar.number}.
                </span>
                <h2 className="font-display mt-4 text-xl font-bold text-white">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyUsSection />
      <ContactSection />
    </div>
  );
}
