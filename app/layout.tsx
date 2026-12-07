import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import FloatingUtilities from '@/components/FloatingUtilities';
import PageTransition from '@/components/PageTransition';
import { getSiteUrl } from '@/lib/site-url';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#060608',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Falcon Media Agency | Digital Marketing & Creative Studio',
    template: '%s | Falcon Media Agency',
  },
  description:
    'Creative strategies, powerful digital experiences, and measurable growth. Falcon Media helps ambitious brands dominate their digital presence.',
  openGraph: {
    type: 'website',
    siteName: 'Falcon Media Agency',
    title: 'Falcon Media Agency | We Turn Attention Into Growth',
    description:
      'Creative strategies, powerful digital experiences, and measurable growth for ambitious brands.',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Falcon Media Agency | Digital Marketing & Creative Studio',
    description:
      'Creative strategies, powerful digital experiences, and measurable growth for ambitious brands.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Falcon Media Agency',
    url: siteUrl,
    description:
      'Creative strategies, powerful digital experiences, and measurable growth. Social media marketing, performance marketing, branding, web development, content, video production, and SEO.',
    slogan: 'Ideas That Fly. Strategies That Scale.',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@falconmedia.agency',
    sameAs: [
      'https://www.instagram.com',
      'https://www.linkedin.com',
      'https://www.facebook.com',
    ],
  };

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#060608] text-white antialiased" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CustomCursor />
        <Navbar />
        <main id="main-content" className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingUtilities />
      </body>
    </html>
  );
}
