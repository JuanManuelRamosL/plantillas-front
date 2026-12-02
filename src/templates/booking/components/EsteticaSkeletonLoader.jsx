export default function EsteticaSkeletonLoader() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCF9F7] w-full font-serif">
      {/* HEADER FALSO */}
      <header className="w-full sticky top-0 z-50 bg-[#FCF9F7]/95 backdrop-blur-md border-b border-[#EBE2DA]">
        <div className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
          <div className="h-8 w-32 sm:w-48 skeleton-shimmer rounded-lg bg-[#EBE2DA]"></div>
          <div className="hidden md:flex gap-8 items-center">
            <div className="h-4 w-16 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
            <div className="h-4 w-16 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
            <div className="h-4 w-16 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
            <div className="h-10 w-32 skeleton-shimmer rounded-full bg-[#EBE2DA]"></div>
          </div>
          <div className="md:hidden w-8 h-8 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
        </div>
      </header>

      <main className="flex-1 w-full">
        {/* HERO SECTION */}
        <section className="max-w-7xl mx-auto px-6 pt-8 pb-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="pt-4 md:pt-12">
            <div className="h-6 w-48 skeleton-shimmer rounded-full bg-[#EBE2DA] mb-6"></div>
            <div className="h-16 md:h-24 w-full max-w-lg skeleton-shimmer rounded-2xl bg-[#EBE2DA] mb-6"></div>
            <div className="h-4 w-full max-w-md skeleton-shimmer rounded-md bg-[#EBE2DA] mb-2"></div>
            <div className="h-4 w-3/4 max-w-sm skeleton-shimmer rounded-md bg-[#EBE2DA] mb-8"></div>
            <div className="flex gap-4">
              <div className="h-12 w-40 skeleton-shimmer rounded-full bg-[#EBE2DA]"></div>
              <div className="h-12 w-40 skeleton-shimmer rounded-full bg-[#EBE2DA]"></div>
            </div>
          </div>
          <div className="relative h-[400px] md:h-[600px] w-full max-w-md mx-auto mt-8 md:mt-0">
            <div className="absolute inset-0 rounded-t-full skeleton-shimmer bg-[#EBE2DA]"></div>
          </div>
        </section>

        {/* TRATAMIENTOS */}
        <section className="py-20 bg-[#F9F4F1]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col items-center mb-16">
              <div className="h-4 w-32 skeleton-shimmer rounded-md bg-[#EBE2DA] mb-4"></div>
              <div className="h-12 w-64 skeleton-shimmer rounded-xl bg-[#EBE2DA]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm"
                >
                  <div className="h-8 w-32 skeleton-shimmer rounded-md bg-[#EBE2DA] mb-6"></div>
                  <div className="space-y-6">
                    {[1, 2, 3].map((j) => (
                      <div
                        key={j}
                        className="flex justify-between items-start gap-4 border-b border-slate-50 pb-4 last:border-0"
                      >
                        <div className="w-full">
                          <div className="h-5 w-3/4 skeleton-shimmer rounded-md bg-[#EBE2DA] mb-2"></div>
                          <div className="h-3 w-1/2 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="h-4 w-12 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
                          <div className="h-8 w-20 skeleton-shimmer rounded-full bg-[#EBE2DA]"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HORARIOS */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col items-center mb-16">
              <div className="h-4 w-24 skeleton-shimmer rounded-md bg-[#EBE2DA] mb-4"></div>
              <div className="h-12 w-72 skeleton-shimmer rounded-xl bg-[#EBE2DA]"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <div className="h-8 w-40 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
                  <div className="flex gap-4">
                    <div className="h-4 w-16 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
                    <div className="h-4 w-16 skeleton-shimmer rounded-md bg-[#EBE2DA]"></div>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="h-4 w-full skeleton-shimmer rounded-md bg-[#EBE2DA] mx-auto"
                    ></div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {[...Array(31)].map((_, i) => (
                    <div
                      key={i}
                      className="h-[70px] rounded-xl skeleton-shimmer bg-[#EBE2DA]"
                    ></div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="h-8 w-40 skeleton-shimmer rounded-md bg-[#EBE2DA] mb-6"></div>
                <div className="space-y-2">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="h-12 w-full skeleton-shimmer rounded-xl bg-[#EBE2DA]"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section className="py-20 bg-[#E5E9E5]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex flex-col items-center mb-12">
              <div className="h-4 w-28 skeleton-shimmer rounded-md bg-[#d1d6d1] mb-4"></div>
              <div className="h-12 w-56 skeleton-shimmer rounded-xl bg-[#d1d6d1]"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-6 h-24 skeleton-shimmer"
                  ></div>
                ))}
                <div className="h-14 w-full skeleton-shimmer rounded-2xl mt-4"></div>
              </div>
              <div className="bg-white/50 rounded-3xl h-[350px] skeleton-shimmer"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
