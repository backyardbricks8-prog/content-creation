'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/lib/data';

export default function ProcessSection({ showDetailLink = true }: { showDetailLink?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.process-step-btn', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="border-b border-white/[0.08] bg-[#0a0a0d] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end lg:pb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              Execution Framework
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.5vw,3rem)] font-bold tracking-tight text-white">
              FROM VISION TO EXECUTION
            </h2>
          </div>

          {showDetailLink && (
            <Link
              href="/process"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              <span>Full Methodology</span>
              <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Mobile (< md): Vertical Connected Timeline */}
        <div className="relative mt-10 space-y-4 pl-6 md:hidden">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-white/15"
          />
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={item.step} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[21px] h-2.5 w-2.5 rounded-full border transition-colors ${
                    isActive
                      ? 'border-blue-400 bg-blue-500'
                      : 'border-white/30 bg-[#0a0a0d]'
                  }`}
                />
                <div
                  className={`rounded-xl border transition-colors ${
                    isActive
                      ? 'border-blue-500 bg-[#101320]'
                      : 'border-white/10 bg-[#0d0d12]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 p-4 text-left"
                  >
                    <div>
                      <span className="font-mono-tabular text-xs font-semibold text-blue-400">
                        {item.step} · {item.title}
                      </span>
                      <p className="mt-1 text-sm font-medium text-white">{item.summary}</p>
                    </div>
                  </button>

                  {isActive && (
                    <div className="border-t border-white/[0.08] px-4 pt-3.5 pb-4">
                      <p className="text-sm leading-relaxed text-zinc-300">{item.detail}</p>
                      <ul className="mt-3 space-y-1.5 text-xs text-zinc-300">
                        {item.outputs.map((output) => (
                          <li key={output} className="flex items-center gap-2">
                            <span className="font-mono-tabular text-blue-400">→</span>
                            <span>{output}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop (md+): Horizontal 5-Stage Selector + Detail Panel */}
        <div className="mt-12 hidden md:block">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            {PROCESS_STEPS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`process-step-btn flex min-h-[120px] flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'border-blue-500 bg-[#101320]'
                      : 'border-white/10 bg-[#0d0d12] hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-tabular text-xs font-semibold ${
                        isActive ? 'text-blue-400' : 'text-zinc-500'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-6 rounded-full transition-colors ${
                        isActive ? 'bg-blue-500' : 'bg-white/10'
                      }`}
                    />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-[#0d0d12] p-7 lg:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono-tabular text-xs text-blue-400">
                  Phase {currentStep.step} · {currentStep.title}
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-zinc-200 lg:text-lg">
                  {currentStep.detail}
                </p>
              </div>
              <div className="border-t border-white/[0.08] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Stage Deliverables
                </p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                  {currentStep.outputs.map((output) => (
                    <li key={output} className="flex items-center gap-2.5">
                      <span className="font-mono-tabular text-xs text-blue-400">→</span>
                      <span>{output}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
