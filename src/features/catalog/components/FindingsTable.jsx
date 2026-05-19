const badges = {
  duplicate: 'border-rose-200 bg-rose-50 text-rose-700',
  similarity: 'border-slate-200 bg-slate-50 text-slate-700',
  variation: 'border-sky-200 bg-sky-50 text-sky-700',
  title: 'border-amber-200 bg-amber-50 text-amber-700',
}

const labels = {
  duplicate: 'Duplicado',
  similarity: 'Similar',
  variation: 'Variacao',
  title: 'Titulo',
}

export function FindingsTable({ findings, totalFindings = findings.length }) {
  return (
    <section id="achados" className="animate-fade-in flex h-full min-h-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex shrink-0 flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Achados da analise</h2>
          <p className="mt-1 text-sm text-slate-600">
            Priorize itens de maior impacto antes de exportar ou subir produtos.
          </p>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-700">
          {totalFindings} achados
        </span>
      </div>

      {findings.length > 0 ? (
        <div className="min-h-0 flex-1 overflow-auto">
          <table className="min-w-[760px] divide-y divide-slate-200 text-left text-sm">
            <thead className="sticky top-0 z-10 bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
              <tr>
                <th className="whitespace-nowrap px-5 py-3 font-semibold">Tipo</th>
                <th className="whitespace-nowrap px-5 py-3 font-semibold">Ocorrencia</th>
                <th className="whitespace-nowrap px-5 py-3 font-semibold">Produtos</th>
                <th className="whitespace-nowrap px-5 py-3 font-semibold">Severidade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {findings.map((finding) => (
                <tr key={finding.id} className="align-top">
                  <td className="px-5 py-4">
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${badges[finding.type]}`}>
                      {labels[finding.type]}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-950">{finding.title}</p>
                    <p className="mt-1 max-w-md text-slate-600">{finding.description}</p>
                    {finding.metadata?.score && (
                      <p className="mt-2 text-xs font-semibold text-slate-600">
                        Score de similaridade: {Math.round(finding.metadata.score * 100)}%
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    {finding.products.map((product) => (
                      <p key={`${finding.id}-${product.rowNumber}`}>
                        Linha {product.rowNumber}: {product.title || 'Sem titulo'}
                      </p>
                    ))}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-800">{finding.severity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="px-5 py-8 text-sm text-slate-600">
          Nenhum achado critico foi encontrado com as regras atuais. Confira a previa dos produtos antes de finalizar.
        </div>
      )}
    </section>
  )
}
