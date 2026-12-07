import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/data';
import ProcessSection from '@/components/ProcessSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Our Process',
  description:
    'Discover Falcon Media Agency’s 5-phase execution blueprint: Discover, Strategize, Create, Launch, and Optimize.',
};

export default function ProcessPage() {
  return (
    <div className="pt-20">
      <section className="border-b border-white/[0.08] bg-[#060608] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              How We Work
            </p>
            <h1 className="font-display mt-4 text-[clamp(1.9rem,4.5vw,3.75rem)] leading-[1.05] font-bold tracking-tight text-white text-balance">
              FROM VISION TO EXECUTION
            </h1>
            <p className="mt-6 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Great creative only compounds when backed by a disciplined operating system.
              Every engagement follows five transparent stages designed for velocity and
              accountability.
            </p>
          </div>

          <div className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PROCESS_STEPS.map((phase) => (
              <div
                key={phase.step}
                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono-tabular text-xs font-semibold text-blue-400">
                    Stage {phase.step}
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-bold text-white">
                    {phase.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400">{phase.summary}</p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {phase.detail}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:pl-6">
                  <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Key Outputs
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-zinc-200">
                    {phase.outputs.map((out) => (
                      <li key={out}>· {out}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <span>Schedule Discovery Call</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ProcessSection showDetailLink={false} />
      <FaqSection />
      <ContactSection />
    </div>
  );
}
