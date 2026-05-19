import { useMemo, useRef, useState } from 'react'

const ROW_HEIGHT = 44
const TABLE_HEIGHT = 420
const OVERSCAN = 6

export function ProductPreview({
  filterOptions = [],
  onFilterChange,
  products,
  selectedFilter = 'all',
  totalProducts = products.length,
}) {
  const tableContainerRef = useRef(null)
  const [scrollTop, setScrollTop] = useState(0)
  const totalRows = products.length
  const visibleRange = useMemo(() => {
    const visibleCount = Math.ceil(TABLE_HEIGHT / ROW_HEIGHT)
    const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN)
    const endIndex = Math.min(totalRows, startIndex + visibleCount + OVERSCAN * 2)

    return { endIndex, startIndex }
  }, [scrollTop, totalRows])
  const visibleProducts = products.slice(visibleRange.startIndex, visibleRange.endIndex)
  const topSpacerHeight = visibleRange.startIndex * ROW_HEIGHT
  const bottomSpacerHeight = Math.max(0, (totalRows - visibleRange.endIndex) * ROW_HEIGHT)

  function handleFilterClick(filterId) {
    setScrollTop(0)
    if (tableContainerRef.current) {
      tableContainerRef.current.scrollTop = 0
    }
    onFilterChange?.(filterId)
  }

  return (
    <section id="produtos" className="animate-fade-in flex h-full min-h-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Produtos importados</h2>
          <p className="mt-1 text-sm text-slate-600">
            Tabela virtualizada para navegar catalogos grandes sem travar a interface.
          </p>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">
          {totalProducts} produtos
        </span>
      </div>

      {filterOptions.length > 0 && (
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 px-5 py-3">
          {filterOptions.map((option) => (
            <button
              className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                selectedFilter === option.id
                  ? 'border-slate-950 bg-slate-950 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
              key={option.id}
              onClick={() => handleFilterClick(option.id)}
              type="button"
            >
              {option.label} ({option.count})
            </button>
          ))}
        </div>
      )}

      <div
        className="min-h-0 flex-1 overflow-auto"
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
        ref={tableContainerRef}
      >
        <table className="min-w-[760px] divide-y divide-slate-200 text-left text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="whitespace-nowrap px-5 py-3 font-semibold">Linha</th>
              <th className="whitespace-nowrap px-5 py-3 font-semibold">SKU</th>
              <th className="whitespace-nowrap px-5 py-3 font-semibold">Titulo</th>
              <th className="whitespace-nowrap px-5 py-3 font-semibold">Marca</th>
              <th className="whitespace-nowrap px-5 py-3 font-semibold">Categoria</th>
              <th className="whitespace-nowrap px-5 py-3 font-semibold">Preco</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {topSpacerHeight > 0 && (
              <tr aria-hidden="true">
                <td colSpan="6" style={{ height: topSpacerHeight, padding: 0 }} />
              </tr>
            )}
            {visibleProducts.map((product) => (
              <tr key={`${product.id}-${product.rowNumber}`}>
                <td className="px-5 py-3 text-slate-600">{product.rowNumber}</td>
                <td className="px-5 py-3 font-medium text-slate-900">{product.id}</td>
                <td className="px-5 py-3 text-slate-700">{product.title || '-'}</td>
                <td className="px-5 py-3 text-slate-700">{product.brand || '-'}</td>
                <td className="px-5 py-3 text-slate-700">{product.category || '-'}</td>
                <td className="px-5 py-3 text-slate-700">{product.price || '-'}</td>
              </tr>
            ))}
            {bottomSpacerHeight > 0 && (
              <tr aria-hidden="true">
                <td colSpan="6" style={{ height: bottomSpacerHeight, padding: 0 }} />
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
