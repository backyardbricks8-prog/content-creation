import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '@/lib/data';
import ProcessSection from '@/components/ProcessSection';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Falcon Media Agency services: Social Media Marketing, Performance Marketing, Branding & Identity, Website Development, Content Creation, Video Production, and SEO.',
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      <section className="border-b border-white/[0.08] bg-[#060608] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              Full-Spectrum Capabilities
            </p>
            <h1 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white text-balance">
              WHAT WE DO
            </h1>
            <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Choose an individual sprint or assemble an integrated multi-channel retainer.
              Every discipline is built around clarity, craft, and measurable commercial
              growth.
            </p>
          </div>

          <div className="mt-10 space-y-6 sm:mt-14">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 rounded-xl border border-white/10 bg-[#0d0d12] p-5 transition-colors hover:border-white/20 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
                  <div className="lg:col-span-6">
                    <div className="flex items-center gap-3 text-xs text-zinc-400">
                      <span className="font-mono-tabular text-blue-400">
                        {service.number}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Core Discipline</span>
                    </div>
                    <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base font-medium text-zinc-200">
                      {service.shortDesc}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                      {service.fullDesc}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      Key Deliverables
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-zinc-200"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-blue-400"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs text-zinc-400">
                      <span className="font-semibold text-zinc-200">Outcome Focus: </span>
                      {service.outcomeFocus}
                    </p>
                  </div>

                  <div className="flex items-start lg:col-span-2 lg:justify-end">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500 lg:w-auto"
                    >
                      <span>Start Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection showDetailLink />
      <ContactSection />
    </div>
  );
}
