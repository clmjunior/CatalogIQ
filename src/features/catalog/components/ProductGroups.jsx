import { useState } from 'react'
import { Button } from '../../../components/ui/Button'

export function ProductGroups({ groups, onExport, onRemoveProduct, totalGroups = groups.length }) {
  const [expandedGroups, setExpandedGroups] = useState({})

  function toggleGroup(groupId) {
    setExpandedGroups((current) => ({
      ...current,
      [groupId]: !current[groupId],
    }))
  }

  return (
    <section className="flex h-full min-h-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="shrink-0 border-b border-slate-200 px-5 py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Grupos detectados</h2>
            <p className="mt-1 text-sm text-slate-600">
              Expanda cada grupo, remova produtos incorretos e exporte quando a revisao estiver pronta.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">
              {totalGroups} grupos
            </span>
            <Button disabled={totalGroups === 0} variant="secondary" onClick={onExport}>
              Exportar grupos CSV
            </Button>
          </div>
        </div>
      </div>

      {groups.length > 0 ? (
        <div className="min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto">
          {groups.map((group) => {
            const isExpanded = Boolean(expandedGroups[group.id])

            return (
              <article key={group.id} className="animate-fade-in px-5 py-3">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-950">{group.name}</h3>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                        {group.products.length} produtos
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">
                      Confiança: <strong>{Math.round(group.confidence * 100)}%</strong>
                    </p>
                  </div>

                  <Button variant="secondary" onClick={() => toggleGroup(group.id)}>
                    {isExpanded ? 'Recolher grupo' : 'Expandir grupo'}
                  </Button>
                </div>

                {isExpanded && (
                  <div className="animate-fade-in mt-3 max-h-72 overflow-auto rounded-xl border border-slate-200">
                    <table className="min-w-[680px] divide-y divide-slate-200 text-left text-sm">
                      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
                        <tr>
                          <th className="whitespace-nowrap px-4 py-3 font-semibold">Linha</th>
                          <th className="whitespace-nowrap px-4 py-3 font-semibold">SKU</th>
                          <th className="whitespace-nowrap px-4 py-3 font-semibold">Titulo</th>
                          <th className="whitespace-nowrap px-4 py-3 font-semibold">Marca</th>
                          <th className="whitespace-nowrap px-4 py-3 font-semibold">Acao</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {group.products.map((product) => (
                          <tr key={`${group.id}-${product.rowNumber}`}>
                            <td className="px-4 py-3 text-slate-600">{product.rowNumber}</td>
                            <td className="px-4 py-3 font-medium text-slate-900">{product.id}</td>
                            <td className="px-4 py-3 text-slate-700">{product.title || '-'}</td>
                            <td className="px-4 py-3 text-slate-700">{product.brand || '-'}</td>
                            <td className="px-4 py-3">
                              <Button className="h-8 px-3" variant="ghost" onClick={() => onRemoveProduct(group.id, product.rowNumber)}>
                                Remover
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="px-5 py-8 text-sm text-slate-600">
          Nenhum grupo automatico foi detectado. Voce ainda pode revisar achados e a previa dos produtos importados.
        </div>
      )}
    </section>
  )
}
