import Link from 'next/link';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { Icon } from '@/components/common/Icon';

export default function PropertyNotFound() {
  return (
    <div className="min-h-screen bg-clear-day text-nordic-dark font-display flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-soft border border-nordic-dark/10 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-hint-of-green/60 text-mosque flex items-center justify-center mx-auto">
            <Icon name="home" className="text-2xl" />
          </div>
          <h1 className="text-2xl font-light text-nordic-dark">
            Property not found
          </h1>
          <p className="text-sm text-nordic-muted">
            This residence may have been removed or the link might be
            incorrect.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-mosque hover:bg-[#005544] text-white rounded-lg text-sm font-medium transition-colors"
            >
              <Icon name="arrow_back" className="text-base" />
              <span>Back to all listings</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
