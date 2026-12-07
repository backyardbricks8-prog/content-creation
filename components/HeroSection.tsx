'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { STUDIO_IMAGES } from '@/lib/data';
import MagneticButton from './MagneticButton';

const STUDIO_METRICS = [
  { target: 7, suffix: '', prefix: '0', label: 'Core Growth Disciplines' },
  { target: 5, suffix: '', prefix: '0', label: 'Phase Execution Blueprint' },
  { target: 24, suffix: 'h', prefix: '', label: 'Strategy Desk Response' },
  { target: 100, suffix: '%', prefix: '', label: 'Bespoke Brand Architecture' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, translateX: 0, translateY: 0 });
  const [counts, setCounts] = useState<number[]>(STUDIO_METRICS.map((m) => m.target));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const isSmallScreen = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal-item', {
        y: isSmallScreen ? 14 : 26,
        opacity: 0,
        duration: isSmallScreen ? 0.55 : 0.75,
        stagger: isSmallScreen ? 0.06 : 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-visual-frame', {
        scale: isSmallScreen ? 0.98 : 0.96,
        opacity: 0,
        duration: isSmallScreen ? 0.6 : 0.9,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      STUDIO_METRICS.forEach((metric, index) => {
        const counterObj = { val: 0 };
        gsap.to(counterObj, {
          val: metric.target,
          duration: isSmallScreen ? 0.75 : 1.1,
          delay: 0.2 + index * 0.06,
          ease: 'power2.out',
          onUpdate: () => {
            setCounts((prev) => {
              const next = [...prev];
              next[index] = Math.round(counterObj.val);
              return next;
            });
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleVisualMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      !window.matchMedia('(pointer: fine)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -normY * 6,
      rotateY: normX * 8,
      translateX: normX * 10,
      translateY: normY * 8,
    });
  };

  const handleVisualMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, translateX: 0, translateY: 0 });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#060608] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Subtle electric cobalt architectural ambiance (desktop/tablet optimized) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 hidden h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[140px] sm:block"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="hero-reveal-item text-[11px] font-medium tracking-[0.16em] text-blue-400 uppercase sm:text-xs sm:tracking-[0.18em]">
              Digital Marketing &amp; Creative Studio
            </p>

            <h1 className="hero-reveal-item font-display mt-4 text-[clamp(1.9rem,5.2vw,4.15rem)] leading-[1.04] font-bold tracking-tight text-white text-balance sm:mt-5">
              WE TURN ATTENTION INTO GROWTH.
            </h1>

            <p className="hero-reveal-item mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:mt-6 sm:text-base lg:text-lg">
              Creative strategies. Powerful digital experiences. Measurable results. We help
              ambitious brands dominate their digital presence.
            </p>

            <div className="hero-reveal-item mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <MagneticButton
                href="/contact"
                className="min-h-[46px] w-full rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 active:bg-blue-700 hover:bg-blue-500 sm:w-auto"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <Link
                href="/work"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 active:bg-white/[0.08] hover:border-white/30 hover:bg-white/[0.07] sm:w-auto"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right 3D Falcon Sculptural Visual */}
          <div
            ref={visualRef}
            onMouseMove={handleVisualMouseMove}
            onMouseLeave={handleVisualMouseLeave}
            className="hero-visual-frame relative aspect-[16/10] w-full sm:aspect-[16/9] lg:col-span-6 lg:aspect-auto lg:min-h-[460px]"
            style={{ perspective: '1200px' }}
          >
            <div
              className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0f]"
              style={
                tilt.rotateX !== 0 || tilt.rotateY !== 0
                  ? {
                      transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translate3d(${tilt.translateX}px, ${tilt.translateY}px, 0)`,
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }
                  : {
                      transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }
              }
            >
              <Image
                src={STUDIO_IMAGES.heroFalcon}
                alt="Abstract 3D obsidian and brushed titanium falcon-wing architectural sculpture"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-transparent to-[#060608]/20"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 border-t border-white/15 pt-3 sm:right-5 sm:bottom-5 sm:left-5 sm:pt-3.5">
                <p className="text-[11px] font-medium tracking-wider text-zinc-300 uppercase sm:text-xs">
                  Precision Creative &amp; Growth Engineering
                </p>
                <span className="font-mono-tabular text-xs text-blue-400 shrink-0">2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Structural Strip Below Split */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] min-[360px]:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <div key={metric.label} className="bg-[#0a0a0e] px-5 py-4 sm:px-8 sm:py-6">
              <div className="font-mono-tabular text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {metric.prefix}
                {counts[idx]}
                {metric.suffix}
              </div>
              <p className="mt-1 text-xs font-medium text-zinc-400 sm:mt-1.5 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
