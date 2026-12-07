import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIO_CONTACT } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Falcon Media Agency website visitors and prospective clients.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
          Legal
        </p>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-zinc-400">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8 text-sm leading-relaxed text-zinc-300 sm:text-base">
          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit an enquiry through our project form, Falcon Media Agency
              collects the contact and project details you provide—such as your full name,
              business email address, phone number, company name, selected service, budget
              range, and project overview.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use submitted enquiry details solely to evaluate your project requirements,
              prepare tailored strategic proposals, and communicate with you regarding your
              request. We never sell or rent your contact information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              3. Data Handling &amp; Security
            </h2>
            <p className="mt-2">
              Form submissions are validated server-side and transmitted securely. Where
              configured, enquiry records may be forwarded to our designated CRM or Google
              Sheets workspace exclusively for client onboarding and communication.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-white">
              4. Your Rights &amp; Contact
            </h2>
            <p className="mt-2">
              You may request access to, correction of, or deletion of your enquiry
              information at any time by contacting{' '}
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
              href="/contact"
              className="text-sm font-semibold text-blue-400 hover:text-blue-300"
            >
              Return to Contact →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
