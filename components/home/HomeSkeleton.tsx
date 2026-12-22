export function HomeSkeleton() {
  return (
    <div className="min-h-screen bg-background-light text-nordic-dark font-display">
      {/* Navbar Skeleton */}
      <div className="sticky top-0 z-50 bg-background-light/95 border-b border-nordic-dark/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-nordic-dark/10 animate-pulse" />
            <div className="h-5 w-28 rounded bg-nordic-dark/10 animate-pulse" />
          </div>
          <div className="hidden md:flex items-center gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-4 w-16 rounded bg-nordic-dark/10 animate-pulse"
              />
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-nordic-dark/10 animate-pulse" />
            <div className="w-9 h-9 rounded-full bg-nordic-dark/10 animate-pulse" />
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Hero Skeleton */}
        <section className="py-12 md:py-16 max-w-3xl mx-auto text-center space-y-8">
          <div className="h-12 md:h-14 w-3/4 mx-auto rounded-xl bg-nordic-dark/10 animate-pulse" />
          <div className="h-14 max-w-2xl mx-auto rounded-xl bg-white shadow-soft animate-pulse" />
          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-9 w-24 rounded-full bg-white animate-pulse"
              />
            ))}
          </div>
        </section>

        {/* Featured Skeleton */}
        <section className="mb-16">
          <div className="mb-8 space-y-2">
            <div className="h-7 w-52 rounded bg-nordic-dark/10 animate-pulse" />
            <div className="h-4 w-72 rounded bg-nordic-dark/5 animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden bg-white shadow-soft"
              >
                <div className="aspect-[4/3] w-full bg-nordic-dark/10 animate-pulse" />
                <div className="p-6 space-y-4">
                  <div className="flex justify-between">
                    <div className="h-6 w-48 rounded bg-nordic-dark/10 animate-pulse" />
                    <div className="h-6 w-28 rounded bg-mosque/15 animate-pulse" />
                  </div>
                  <div className="h-4 w-40 rounded bg-nordic-dark/5 animate-pulse" />
                  <div className="h-px bg-nordic-dark/5" />
                  <div className="flex gap-6">
                    <div className="h-4 w-16 rounded bg-nordic-dark/10 animate-pulse" />
                    <div className="h-4 w-16 rounded bg-nordic-dark/10 animate-pulse" />
                    <div className="h-4 w-20 rounded bg-nordic-dark/10 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Market Grid Skeleton */}
        <section>
          <div className="mb-8 space-y-2">
            <div className="h-7 w-44 rounded bg-nordic-dark/10 animate-pulse" />
            <div className="h-4 w-60 rounded bg-nordic-dark/5 animate-pulse" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl overflow-hidden shadow-card"
              >
                <div className="aspect-[4/3] bg-nordic-dark/10 animate-pulse" />
                <div className="p-4 space-y-3">
                  <div className="h-5 w-24 rounded bg-nordic-dark/10 animate-pulse" />
                  <div className="h-4 w-40 rounded bg-nordic-dark/10 animate-pulse" />
                  <div className="h-3 w-32 rounded bg-nordic-dark/5 animate-pulse" />
                  <div className="pt-3 border-t border-gray-100 flex justify-between">
                    <div className="h-3 w-8 rounded bg-nordic-dark/10 animate-pulse" />
                    <div className="h-3 w-8 rounded bg-nordic-dark/10 animate-pulse" />
                    <div className="h-3 w-12 rounded bg-nordic-dark/10 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
