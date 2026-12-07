'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { SERVICES } from '@/lib/data';

export default function ServicesShowcase() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) || SERVICES[0];

  return (
    <section
      id="services"
      className="border-b border-white/[0.08] bg-[#060608] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-8 md:flex-row md:items-end lg:pb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              Capabilities
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.5vw,3rem)] font-bold tracking-tight text-white">
              WHAT WE DO
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            <span>Explore Full Capabilities</span>
            <ArrowUpRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile (1-col) & Tablet (2-col) Interactive Service Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:hidden">
          {SERVICES.map((service) => {
            const isExpanded = service.id === activeId;
            return (
              <div
                key={service.id}
                className={`rounded-xl border transition-colors ${
                  isExpanded
                    ? 'border-blue-500/60 bg-[#0d0d14]'
                    : 'border-white/10 bg-[#0a0a0e]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setActiveId(isExpanded ? '' : service.id)}
                  className="flex min-h-[44px] w-full items-start justify-between gap-4 p-5 text-left active:bg-white/[0.03]"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono-tabular text-xs font-medium text-blue-400">
                      {service.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                        {service.shortDesc}
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180 text-blue-400' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-white/[0.08] px-5 pt-4 pb-5">
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {service.fullDesc}
                    </p>
                    <ul className="mt-4 space-y-2">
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
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500"
                      >
                        <span>Request Proposal</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/services#${service.id}`}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-white/30"
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop (lg+): Interactive 7-Service List + Sticky Spotlight Inspector */}
        <div className="mt-12 hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {SERVICES.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`group flex min-h-[60px] w-full items-start justify-between gap-6 px-5 py-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isSelected ? 'bg-[#101016]' : 'hover:bg-[#0b0b10]'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono-tabular text-xs font-medium transition-colors ${
                        isSelected ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
                      }`}
                    >
                      {service.number}.
                    </span>
                    <div>
                      <h3
                        className={`font-display text-xl font-semibold tracking-tight transition-colors ${
                          isSelected ? 'text-white' : 'text-zinc-200 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">{service.shortDesc}</p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                      isSelected
                        ? 'translate-x-0.5 -translate-y-0.5 text-blue-400'
                        : 'text-zinc-600 group-hover:text-zinc-300'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#0d0d12] p-8">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Discipline {activeService.number}</span>
                <span aria-hidden="true">·</span>
                <span>Falcon Media Core</span>
              </div>

              <h3 className="font-display mt-4 text-3xl font-bold tracking-tight text-white">
                {activeService.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {activeService.fullDesc}
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-6">
                <p className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  Core Deliverables
                </p>
                <ul className="mt-4 space-y-2.5">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm text-zinc-200"
                    >
                      <Check className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-lg border border-white/[0.08] bg-[#07070a] p-4">
                <p className="text-xs font-medium text-zinc-400">Commercial Focus</p>
                <p className="mt-1 text-sm font-medium text-white">
                  {activeService.outcomeFocus}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-blue-500"
                >
                  <span>Request Proposal</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/services#${activeService.id}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/15 px-4 py-3 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:text-white"
                >
                  Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
