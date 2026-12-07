'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function BrandStatement() {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.statement-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="border-b border-white/[0.08] bg-[#0a0a0d] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="statement-reveal text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase">
              Agency Philosophy
            </p>
            <h2 className="statement-reveal font-display mt-4 text-[clamp(1.75rem,4.5vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-white text-balance">
              NOT JUST AN AGENCY.
              <span className="block text-blue-500">YOUR GROWTH PARTNER.</span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="statement-reveal text-sm leading-relaxed text-zinc-300 sm:text-base lg:text-lg">
              We combine creativity, strategy, technology and data to build brands that
              stand out and businesses that grow.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
