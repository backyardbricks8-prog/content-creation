'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Eye, X } from 'lucide-react';
import {
  CASE_STUDIES,
  PROJECT_CATEGORIES,
  type CaseStudy,
  type ProjectCategory,
} from '@/lib/data';

interface PortfolioShowcaseProps {
  limit?: number;
  showViewAllLink?: boolean;
}

export default function PortfolioShowcase({
  limit,
  showViewAllLink = true,
}: PortfolioShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [previewStudy, setPreviewStudy] = useState<CaseStudy | null>(null);

  const filteredStudies =
    selectedCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedCategory);

  const visibleStudies = limit ? filteredStudies.slice(0, limit) : filteredStudies;

  useEffect(() => {
    if (!previewStudy) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewStudy(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewStudy]);

  return (
    <section
      id="work"
      className="border-b border-white/[0.08] bg-[#0a0a0d] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end lg:pb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              Demo Case Studies
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.5vw,3rem)] font-bold tracking-tight text-white">
              SELECTED WORK. REAL IMPACT.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400">
              Conceptual demo projects illustrating our visual systems, engineering standards,
              and strategic rigor until client-approved case studies are supplied.
            </p>
          </div>

          {showViewAllLink && (
            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-white"
            >
              <span>View Full Archive</span>
              <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Interactive Category Filter Controls (touch-friendly & zero overflow) */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex max-w-full flex-wrap items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#060608] p-1.5 sm:inline-flex"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-400 active:bg-white/[0.06] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-12">
          {visibleStudies.map((study, index) => {
            const total = visibleStudies.length;
            const isSingle = total === 1;
            const isLastOdd = total % 2 === 1 && index === total - 1;
            const posInBlock = index % 4;
            const lgSpan =
              isSingle || isLastOdd
                ? 'lg:col-span-12'
                : posInBlock === 0 || posInBlock === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-5';
            const mdSpan = isSingle || isLastOdd ? 'md:col-span-2' : '';

            return (
              <article
                key={study.slug}
                className={`group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12] transition-colors duration-200 hover:border-white/25 ${mdSpan} ${lgSpan}`}
              >
                {/* Visual Surface */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060608]">
                  {study.image ? (
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 55vw"
                      referrerPolicy="no-referrer"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0e1320] via-[#0a0b10] to-[#060608] p-5 sm:p-7">
                      <div className="flex items-center justify-between text-xs text-zinc-400">
                        <span>{study.category}</span>
                        <span className="font-mono-tabular">{study.year}</span>
                      </div>
                      <div>
                        <p className="font-mono-tabular text-[11px] text-blue-400 sm:text-xs">
                          {study.scopeHighlights.map((h) => h.value).join(' · ')}
                        </p>
                        <p className="font-display mt-1.5 text-lg font-bold tracking-tight text-white sm:mt-2 sm:text-2xl">
                          {study.title}
                        </p>
                      </div>
                      <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3 sm:gap-3 sm:pt-4">
                        {study.scopeHighlights.map((hl) => (
                          <div key={hl.label} className="min-w-0">
                            <p className="truncate text-[10px] text-zinc-500 sm:text-[11px]">
                              {hl.label}
                            </p>
                            <p className="font-mono-tabular mt-0.5 truncate text-[11px] font-medium text-zinc-200 sm:text-xs">
                              {hl.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d12] via-transparent to-transparent opacity-70"
                  />

                  <button
                    type="button"
                    onClick={() => setPreviewStudy(study)}
                    aria-label={`Quick preview ${study.title}`}
                    className="absolute top-3 right-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-white/15 bg-[#060608]/88 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors active:bg-blue-700 hover:border-blue-500 hover:bg-blue-600 sm:top-4 sm:right-4"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>

                {/* Unboxed Editorial Metadata & Actions */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="text-blue-400">{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Demo Project</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{study.year}</span>
                    </div>

                    <h3 className="font-display mt-2.5 text-lg font-bold tracking-tight text-white sm:mt-3 sm:text-2xl">
                      <Link
                        href={`/work/${study.slug}`}
                        className="transition-colors hover:text-blue-400"
                      >
                        {study.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {study.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-xs sm:mt-6 sm:pt-4">
                    <span className="min-w-0 truncate text-zinc-400">
                      {study.servicesUsed.join(' · ')}
                    </span>
                    <Link
                      href={`/work/${study.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:text-blue-400"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Case Study Quick Preview Modal */}
      <AnimatePresence>
        {previewStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setPreviewStudy(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="preview-modal-title"
              className="relative max-h-[88dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-[#0d0d12] p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4 sm:pb-5">
                <div>
                  <p className="text-xs font-medium text-blue-400">{previewStudy.demoLabel}</p>
                  <h3
                    id="preview-modal-title"
                    className="font-display mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl"
                  >
                    {previewStudy.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewStudy(null)}
                  aria-label="Close project preview"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-white/10 text-zinc-400 transition-colors active:bg-white/10 hover:border-white/30 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {previewStudy.image && (
                <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/10 bg-[#060608] sm:mt-6">
                  <Image
                    src={previewStudy.image}
                    alt={previewStudy.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="mt-5 space-y-5 sm:mt-6">
                <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {previewStudy.overview}
                </p>

                <div className="grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      Strategic Approach
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {previewStudy.strategy}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                      Deliverables
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-zinc-300">
                      {previewStudy.deliverables.map((del) => (
                        <li key={del}>· {del}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewStudy(null)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-white/30 hover:text-white sm:w-auto"
                >
                  Close
                </button>
                <Link
                  href={`/work/${previewStudy.slug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500 sm:w-auto"
                >
                  <span>Open Full Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
