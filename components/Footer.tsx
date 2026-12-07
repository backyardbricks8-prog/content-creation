import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl, NAV_LINKS, SERVICES, STUDIO_CONTACT } from '@/lib/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer
      className="border-t border-white/[0.08] bg-[#060608] text-zinc-400"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-[0.16em] text-white uppercase"
            >
              FALCON MEDIA
            </Link>
            <p className="mt-4 max-w-xs text-base font-medium text-zinc-200">
              Ideas That Fly. Strategies That Scale.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              A digital marketing and creative studio uniting Swiss design precision,
              engineering rigor, and performance strategy.
            </p>
            <div className="mt-5">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex min-h-[40px] items-center transition-colors duration-150 hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact Info */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Contact &amp; Social
            </h3>
            <div className="mt-4 space-y-2 text-sm">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="flex min-h-[44px] items-center gap-2.5 break-all text-zinc-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{STUDIO_CONTACT.email}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center gap-2.5 text-zinc-300 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp: {STUDIO_CONTACT.whatsappDisplay}</span>
              </a>
              <p className="flex items-center gap-2.5 py-1 text-zinc-400">
                <MapPin className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                <span>{STUDIO_CONTACT.location}</span>
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase">
                Social Media
              </p>
              <ul className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
                <li>
                  <a
                    href="https://www.instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quiet Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-zinc-500 sm:mt-14 sm:flex-row sm:items-center">
          <p>© {currentYear} Falcon Media Agency. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-zinc-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-zinc-300"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
