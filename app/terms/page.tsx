import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIO_CONTACT } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions governing use of the Falcon Media Agency website.',
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
          Legal
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-white">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-zinc-400">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-zinc-300 sm:text-base">
          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              1. Website Scope &amp; Demo Showcases
            </h2>
            <p className="mt-2">
              This website presents the capabilities, execution methodology, and conceptual
              demo showcases of Falcon Media Agency. Projects explicitly marked as Demo
              Case Studies or Demo Testimonials are illustrative examples of studio craft
              and do not represent third-party client endorsements unless expressly stated.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              2. Intellectual Property
            </h2>
            <p className="mt-2">
              All visual systems, copy, code architecture, and media assets published on
              this website remain the intellectual property of Falcon Media Agency unless
              otherwise specified in a signed client Statement of Work.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              3. Proposals &amp; Client Engagements
            </h2>
            <p className="mt-2">
              Submitting a project brief through our contact form initiates a discovery
              conversation and does not constitute a binding commercial contract. All
              project deliverables, timelines, and fees are governed exclusively by a
              mutually executed master services agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              4. Enquiries
            </h2>
            <p className="mt-2">
              For questions regarding these terms, contact{' '}
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="text-blue-400 underline hover:text-blue-300"
              >
                {STUDIO_CONTACT.email}
              </a>
              .
            </p>
          </section>

          <div className="pt-4">
            <Link
              href="/"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300"
            >
              Return Home →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
