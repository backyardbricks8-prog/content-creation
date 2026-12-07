import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#060608] px-6 pt-20">
      <div className="max-w-lg text-center">
        <p className="font-mono-tabular text-xs font-semibold tracking-widest text-blue-400 uppercase">
          404 · Page Not Found
        </p>
        <h1 className="font-display mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          ROUTE NOT FOUND
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          The page you requested does not exist or has moved. Return to our studio
          flagship to explore our capabilities and work.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
