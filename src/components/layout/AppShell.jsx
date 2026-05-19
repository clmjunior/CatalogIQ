const navigationItems = [
  { label: 'Dashboard', href: '#dashboard', active: true },
  { label: 'Importacoes', href: '#analise' },
  { label: 'Achados', href: '#achados' },
  { label: 'Produtos', href: '#produtos' },
]

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <div className="min-w-0 lg:pl-[280px]">
        <Topbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  )
}

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[280px] border-r border-slate-200 bg-white text-slate-900 lg:flex lg:flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-slate-950 text-sm font-black text-white">
          IQ
        </div>
        <div>
          <p className="text-sm font-semibold leading-4">CatalogIQ</p>
          <p className="text-xs text-slate-600">Catalog intelligence</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-5">
        {navigationItems.map((item) => (
          <a
            className={`group flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition ${
              item.active
                ? 'bg-slate-950 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
            }`}
            href={item.href}
            key={item.label}
          >
            <span className={item.active ? 'text-white' : 'text-slate-700 group-hover:text-slate-950'}>
              {item.label}
            </span>
            {item.active && <span className="h-2 w-2 rounded-full bg-white ring-2 ring-white/30" />}
          </a>
        ))}
      </nav>

      <div className="m-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-950">Plano Starter</p>
        <p className="mt-2 text-xs leading-5 text-slate-600">
          Analises locais ilimitadas enquanto o backend nao entra em cena.
        </p>
      </div>
    </aside>
  )
}

function Topbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-xs font-bold text-white lg:hidden">
            IQ
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-950">Dashboard</p>
            <p className="truncate text-xs text-slate-600">Organizacao inteligente de catalogos</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 md:block">
            Workspace ecommerce
          </div>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-sm font-semibold text-white">
            CI
          </div>
        </div>
      </div>
    </header>
  )
}
