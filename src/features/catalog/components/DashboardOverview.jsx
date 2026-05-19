import { StatCard } from '../../../components/ui/StatCard'

export function DashboardOverview({ summary }) {
  const cards = [
    {
      label: 'Total de produtos',
      value: summary.totalProducts,
      helper: 'Linhas validas importadas do CSV.',
      tone: 'slate',
    },
    {
      label: 'Possiveis duplicados',
      value: summary.duplicateCount,
      helper: 'SKUs ou titulos que merecem revisao.',
      tone: 'rose',
    },
    {
      label: 'Grupos detectados',
      value: summary.groupCount,
      helper: 'Familias provaveis de variacoes.',
      tone: 'cyan',
    },
    {
      label: 'Inconsistencias',
      value: summary.inconsistencyCount,
      helper: 'Titulos curtos, vazios ou fora do padrao.',
      tone: 'amber',
    },
  ]

  return (
    <section id="dashboard" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatCard
          helper={card.helper}
          key={card.label}
          label={card.label}
          tone={card.tone}
          value={card.value}
        />
      ))}
    </section>
  )
}
