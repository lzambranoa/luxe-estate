import Link from 'next/link';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { Icon } from '@/components/common/Icon';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-clear-day text-nordic-dark font-display flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-soft border border-nordic-dark/10 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-mosque">
            404
          </p>
          <h1 className="text-2xl font-light text-nordic-dark">
            Page not found
          </h1>
          <p className="text-sm text-nordic-muted">
            We couldn&apos;t find the page you&apos;re looking for.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-mosque hover:bg-[#005544] text-white rounded-lg text-sm font-medium transition-colors"
            >
              <Icon name="arrow_back" className="text-base" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
