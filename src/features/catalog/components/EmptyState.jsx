export function EmptyState() {
  return (
    <section className="animate-fade-in mt-6 grid gap-4 md:grid-cols-3">
      {[
        ['1. Importe o catalogo', 'Arraste um CSV real da loja ou use a demo Vista Bella para ver o fluxo.'],
        ['2. Revise os grupos', 'Produtos com titulos, cores e tamanhos parecidos aparecem juntos para validacao.'],
        ['3. Exporte o resultado', 'Depois de revisar os agrupamentos, baixe um CSV pronto para seguir o trabalho.'],
      ].map(([title, description]) => (
        <article key={title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
          <h2 className="text-base font-semibold text-slate-950">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        </article>
      ))}
    </section>
  )
}
