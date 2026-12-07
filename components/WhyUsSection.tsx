'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_US_POINTS } from '@/lib/data';

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.why-card', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-b border-white/[0.08] bg-[#060608] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
            Studio Principles
          </p>
          <h2 className="font-display mt-3 text-[clamp(1.85rem,3.5vw,3rem)] font-bold tracking-tight text-white text-balance">
            WHY BRANDS CHOOSE FALCON
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {WHY_US_POINTS.map((point) => (
            <div
              key={point.number}
              className="why-card flex flex-col justify-between bg-[#0a0a0e] p-6 transition-colors duration-200 hover:bg-[#101016] sm:p-8"
            >
              <div>
                <span className="font-mono-tabular text-xs font-medium text-blue-400">
                  {point.number}.
                </span>
                <h3 className="font-display mt-3.5 text-lg font-semibold tracking-tight text-white sm:mt-4 sm:text-xl">
                  {point.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:mt-3">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
