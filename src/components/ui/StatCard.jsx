export function StatCard({ label, value, helper, tone = 'slate' }) {
  const tones = {
    slate: 'border-slate-200 bg-white text-slate-950',
    amber: 'border-slate-200 bg-white text-slate-950',
    cyan: 'border-slate-200 bg-white text-slate-950',
    rose: 'border-slate-200 bg-white text-slate-950',
  }
  const accents = {
    slate: 'bg-slate-900',
    amber: 'bg-amber-500',
    cyan: 'bg-sky-500',
    rose: 'bg-rose-500',
  }

  return (
    <article className={`animate-fade-in rounded-xl border p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${tones[tone]}`}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-600">{label}</p>
        <span className={`h-2 w-2 rounded-full ${accents[tone]}`} />
      </div>
      <div className="mt-5 flex items-end justify-between gap-4">
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
          Atual
        </span>
      </div>
      {helper && <p className="mt-3 text-sm leading-5 text-slate-600">{helper}</p>}
    </article>
  )
}
