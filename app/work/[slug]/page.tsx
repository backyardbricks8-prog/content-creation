import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CASE_STUDIES } from '@/lib/data';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);
  if (!study) {
    return { title: 'Project Not Found' };
  }
  return {
    title: study.title,
    description: study.subtitle,
  };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = CASE_STUDIES.findIndex((item) => item.slug === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const study = CASE_STUDIES[currentIndex];
  const nextStudy = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  return (
    <div className="pt-20">
      <article className="border-b border-white/[0.08] bg-[#060608] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Our Work</span>
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="text-blue-400">{study.category}</span>
                <span aria-hidden="true">·</span>
                <span>{study.demoLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{study.year}</span>
              </div>

              <h1 className="font-display mt-4 text-[clamp(1.85rem,4vw,3.75rem)] leading-[1.06] font-bold tracking-tight text-white text-balance">
                {study.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {study.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-6 min-[380px]:grid-cols-3 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {study.scopeHighlights.map((item) => (
                <div key={item.label} className="min-w-0">
                  <p className="text-xs text-zinc-500">{item.label}</p>
                  <p className="font-mono-tabular mt-1 truncate text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Showcase Plate */}
          <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12] sm:mt-12 sm:aspect-[16/9]">
            {study.image ? (
              <Image
                src={study.image}
                alt={study.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#0e1320] via-[#0a0b10] to-[#060608] p-6 sm:p-14">
                <p className="text-xs font-medium tracking-widest text-blue-400 uppercase">
                  {study.demoLabel}
                </p>
                <div>
                  <p className="font-display max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    {study.title}
                  </p>
                  <p className="mt-3 max-w-xl text-sm text-zinc-300 sm:mt-4 sm:text-base">
                    {study.overview}
                  </p>
                </div>
                <div className="flex flex-wrap gap-6 border-t border-white/10 pt-4 text-xs text-zinc-400 sm:pt-6">
                  <span>Disciplines: {study.servicesUsed.join(' · ')}</span>
                </div>
              </div>
            )}
          </div>

          {/* Editorial Case Study Narrative */}
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <section>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  01. Project Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  {study.overview}
                </p>
              </section>

              <section className="border-t border-white/[0.08] pt-10">
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  02. The Challenge
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  {study.challenge}
                </p>
              </section>

              <section className="border-t border-white/[0.08] pt-10">
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  03. Strategic Approach
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  {study.strategy}
                </p>
              </section>

              <section className="border-t border-white/[0.08] pt-10">
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  04. Execution Breakdown
                </h2>
                <ul className="mt-5 space-y-4">
                  {study.execution.map((step, idx) => (
                    <li key={step} className="flex items-start gap-4 text-zinc-300">
                      <span className="font-mono-tabular mt-0.5 text-xs font-semibold text-blue-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6 rounded-xl border border-white/10 bg-[#0d0d12] p-7">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Disciplines Applied
                  </p>
                  <p className="mt-2 text-sm text-zinc-200">
                    {study.servicesUsed.join(' · ')}
                  </p>
                </div>

                <div className="border-t border-white/[0.08] pt-6">
                  <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    Deliverables
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {study.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-zinc-200"
                      >
                        <Check className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/[0.08] pt-6">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      study.servicesUsed[0] || 'Branding & Identity'
                    )}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Start a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Next Case Study Bar */}
          <div className="mt-20 border-t border-white/[0.08] pt-12">
            <p className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
              Next Demo Case Study
            </p>
            <Link
              href={`/work/${nextStudy.slug}`}
              className="group mt-3 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#0d0d12] p-7 transition-colors hover:border-blue-500/60 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs text-blue-400">{nextStudy.category}</p>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight text-white">
                  {nextStudy.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform group-hover:translate-x-1">
                <span>View Case Study</span>
                <ArrowRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
