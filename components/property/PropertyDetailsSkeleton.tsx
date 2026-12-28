export function PropertyDetailsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="h-4 w-36 rounded bg-nordic-dark/10 animate-pulse mb-6" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left gallery skeleton */}
        <div className="lg:col-span-8 space-y-4">
          <div className="aspect-[16/10] w-full rounded-xl bg-nordic-dark/10 animate-pulse" />
          <div className="flex gap-4 overflow-hidden">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex-none w-48 aspect-[4/3] rounded-lg bg-nordic-dark/10 animate-pulse"
              />
            ))}
          </div>
        </div>

        {/* Right sticky sidebar skeleton */}
        <div className="lg:col-span-4 lg:row-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm space-y-5">
            <div className="h-10 w-44 rounded bg-nordic-dark/10 animate-pulse" />
            <div className="h-4 w-56 rounded bg-nordic-dark/5 animate-pulse" />
            <div className="h-px bg-nordic-dark/5" />
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-nordic-dark/10 animate-pulse" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-32 rounded bg-nordic-dark/10 animate-pulse" />
                <div className="h-3 w-24 rounded bg-mosque/15 animate-pulse" />
              </div>
            </div>
            <div className="h-12 w-full rounded-lg bg-mosque/20 animate-pulse" />
            <div className="h-12 w-full rounded-lg bg-nordic-dark/5 animate-pulse" />
          </div>
          <div className="bg-white p-2 rounded-xl shadow-sm">
            <div className="aspect-[4/3] w-full rounded-lg bg-nordic-dark/10 animate-pulse" />
          </div>
        </div>

        {/* Lower details skeleton */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="h-5 w-40 rounded bg-nordic-dark/10 animate-pulse mb-6" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-lg bg-mosque/5 animate-pulse"
                />
              ))}
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm space-y-3">
            <div className="h-5 w-36 rounded bg-nordic-dark/10 animate-pulse" />
            <div className="h-4 w-full rounded bg-nordic-dark/5 animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-nordic-dark/5 animate-pulse" />
            <div className="h-4 w-2/3 rounded bg-nordic-dark/5 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
