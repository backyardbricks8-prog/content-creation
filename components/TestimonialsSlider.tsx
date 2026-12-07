'use client';

import { useState } from 'react';
import { AnimatePresence, motion, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { DEMO_TESTIMONIALS } from '@/lib/data';

export default function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + DEMO_TESTIMONIALS.length) % DEMO_TESTIMONIALS.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % DEMO_TESTIMONIALS.length);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      nextSlide();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      prevSlide();
    }
  };

  const current = DEMO_TESTIMONIALS[index];

  return (
    <section className="border-b border-white/[0.08] bg-[#060608] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end lg:pb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              Client Perspectives · Demo Placeholders
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.5vw,3rem)] font-bold tracking-tight text-white">
              WHAT OUR CLIENTS SAY
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-tabular mr-2 text-xs text-zinc-400">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(DEMO_TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#0d0d12] text-white transition-colors active:bg-blue-700 hover:border-blue-500 hover:bg-blue-600"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-[#0d0d12] text-white transition-colors active:bg-blue-700 hover:border-blue-500 hover:bg-blue-600"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12] p-5 sm:mt-12 sm:p-10 lg:p-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Quote className="h-7 w-7 text-blue-500/80 sm:h-8 sm:w-8" aria-hidden="true" />
            <span className="text-xs font-medium text-zinc-400">{current.context}</span>
          </div>

          <div className="mt-6 min-h-[160px] touch-pan-y sm:mt-8 sm:min-h-[140px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="cursor-grab active:cursor-grabbing"
              >
                <blockquote className="font-display text-lg leading-snug font-medium tracking-tight text-white sm:text-2xl lg:text-3xl">
                  “{current.quote}”
                </blockquote>

                <div className="mt-6 border-t border-white/[0.08] pt-5 sm:mt-8 sm:pt-6">
                  <p className="text-base font-semibold text-white">{current.author}</p>
                  <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{current.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Touch-friendly 44px hit-target slide indicators */}
          <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
            <div className="flex items-center gap-1">
              {DEMO_TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View demo testimonial ${idx + 1}`}
                  className="flex min-h-[44px] items-center px-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      idx === index ? 'w-10 bg-blue-500' : 'w-4 bg-white/15 hover:bg-white/30'
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-[11px] text-zinc-500 sm:hidden">Swipe to switch</p>
          </div>
        </div>
      </div>
    </section>
  );
}
