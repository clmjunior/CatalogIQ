export function CatalogSkeleton() {
  return (
    <div className="mt-6 grid gap-6">
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold text-slate-950">Processando catalogo</p>
        <p className="mt-1 text-sm text-slate-600">
          Normalizando titulos, comparando tokens e montando grupos detectados.
        </p>
        <div className="mt-5 h-4 w-72 max-w-full rounded bg-slate-100 skeleton-pulse" />
        <div className="mt-6 grid gap-3">
          {[1, 2, 3].map((item) => (
            <div className="grid gap-3 rounded-xl border border-slate-100 p-4 md:grid-cols-[120px_1fr_120px]" key={item}>
              <div className="h-4 rounded bg-slate-100 skeleton-pulse" />
              <div className="h-4 rounded bg-slate-100 skeleton-pulse" />
              <div className="h-4 rounded bg-slate-100 skeleton-pulse" />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="h-5 w-40 rounded bg-slate-200 skeleton-pulse" />
        <div className="mt-5 space-y-3">
          {[1, 2, 3, 4].map((item) => (
            <div className="grid gap-3 md:grid-cols-5" key={item}>
              <div className="h-4 rounded bg-slate-100 skeleton-pulse" />
              <div className="h-4 rounded bg-slate-100 skeleton-pulse md:col-span-2" />
              <div className="h-4 rounded bg-slate-100 skeleton-pulse" />
              <div className="h-4 rounded bg-slate-100 skeleton-pulse" />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
