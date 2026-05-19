import { Button } from '../../../components/ui/Button'

const features = [
  ['Upload CSV inteligente', 'Importe catalogos grandes e veja a estrutura pronta para revisao em segundos.'],
  ['Similaridade com score', 'Compare titulos, tokens e sinais de marca para encontrar produtos parecidos.'],
  ['Grupos editaveis', 'Expanda grupos detectados, remova itens e exporte a organizacao final.'],
  ['Sem backend inicial', 'Tudo roda no navegador enquanto o produto ainda esta em fase de validacao.'],
]

const problems = [
  'Produtos duplicados inflam relatórios e confundem busca interna.',
  'Variacoes ficam soltas como itens independentes no ecommerce.',
  'Titulos inconsistentes derrubam filtros, SEO e conversao.',
]

export function LandingPage({ onOpenApp, onTryDemo }) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a className="flex items-center gap-3" href="#hero">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-sm font-black text-white">
              IQ
            </span>
            <span className="font-semibold">CatalogIQ</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a className="hover:text-slate-950" href="#problema">Problema</a>
            <a className="hover:text-slate-950" href="#solucao">Solucao</a>
            <a className="hover:text-slate-950" href="#funcionalidades">Funcionalidades</a>
            <a className="hover:text-slate-950" href="#exemplo">Exemplo</a>
          </nav>

          <Button onClick={onOpenApp}>
            Abrir app
          </Button>
        </div>
      </header>

      <main>
        <section
          className="relative flex min-h-[92svh] overflow-hidden border-b border-slate-200 bg-slate-50 px-4 pt-28 text-slate-950 sm:px-6 lg:px-8"
          id="hero"
        >
          <HeroProductScene />

          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center pb-24">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">
              SaaS para catalogos ecommerce
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl">
              Transforme CSVs baguncados em catalogos prontos para vender.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              Detecte duplicados, grupos de variacoes e titulos inconsistentes antes que eles
              virem problemas de busca, SEO e operacao.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="h-11 px-5" onClick={onTryDemo}>
                Testar com demo
              </Button>
              <a
                className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50"
                href="#exemplo"
              >
                Ver exemplo visual
              </a>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white px-4 py-18 sm:px-6 lg:px-8 lg:py-20" id="problema">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">Problema</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Catalogo ruim custa margem, tempo e confianca.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Times de ecommerce ainda limpam planilhas manualmente, comparando titulos linha por
                linha enquanto campanhas e integracoes ficam esperando.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {problems.map((problem) => (
                <article className="rounded-xl border border-slate-200 bg-slate-50 p-5" key={problem}>
                  <p className="text-sm leading-6 text-slate-700">{problem}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-18 sm:px-6 lg:px-8 lg:py-20" id="solucao">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">Solucao</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Uma camada de inteligencia antes da publicacao.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                O CatalogIQ le CSVs, normaliza titulos, calcula similaridade e organiza grupos para
                que a equipe revise apenas o que importa.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ['CSV', 'Entrada simples'],
                  ['Score', 'Decisao visivel'],
                  ['Export', 'Saida acionavel'],
                ].map(([title, text]) => (
                  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" key={title}>
                    <p className="text-lg font-semibold text-slate-950">{title}</p>
                    <p className="mt-1 text-sm text-slate-600">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <MiniWorkflow />
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-18 sm:px-6 lg:px-8 lg:py-20" id="funcionalidades">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">
                Funcionalidades
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                O essencial para organizar catalogos sem overengineering.
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {features.map(([title, description]) => (
                <article
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  key={title}
                >
                  <div className="mb-5 h-1.5 w-12 rounded-full bg-slate-900" />
                  <h3 className="font-semibold text-slate-950">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 px-4 py-18 text-white sm:px-6 lg:px-8 lg:py-20" id="exemplo">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">
                Exemplo visual
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                Do arquivo cru ao grupo revisavel.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-200">
                Scores claros, agrupamento automatico e exportacao transformam revisao de catalogo
                em uma rotina controlada.
              </p>
            </div>

            <ProductPreviewMock />
          </div>
        </section>

        <section className="bg-slate-50 px-4 py-18 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">CTA</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Valide a qualidade do seu catalogo antes do proximo upload.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700">
              Comece com um CSV demo ou entre direto na area de analise para testar seus produtos.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="h-11 px-5" onClick={onTryDemo}>
                Testar agora
              </Button>
              <Button className="h-11 px-5" variant="secondary" onClick={onOpenApp}>
                Ir para dashboard
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
          <p className="font-semibold text-slate-950">CatalogIQ</p>
          <p>Organizacao inteligente de catalogos ecommerce.</p>
          <button className="text-left font-semibold text-slate-950 md:text-right" onClick={onOpenApp} type="button">
            Acessar app
          </button>
        </div>
      </footer>
    </div>
  )
}

function HeroProductScene() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute inset-0 bg-slate-50" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-slate-200" />
      <div className="absolute bottom-[-5rem] right-[-4rem] hidden w-[720px] rotate-[-4deg] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/80 md:block">
        <ProductPreviewMock compact />
      </div>
    </div>
  )
}

function MiniWorkflow() {
  return (
    <div className="grid gap-3 text-sm">
      {[
        ['01', 'Importar CSV', 'sku, title, brand, category, price'],
        ['02', 'Calcular score', 'texto + tokens + sinais de marca'],
        ['03', 'Revisar grupos', 'expandir, remover e exportar'],
      ].map(([step, title, detail]) => (
        <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4" key={step}>
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-slate-950 text-xs font-bold text-white">
            {step}
          </span>
          <div>
            <p className="font-semibold text-slate-950">{title}</p>
            <p className="text-slate-600">{detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function ProductPreviewMock({ compact = false }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-950/10">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-slate-950">Grupos detectados</p>
          <p className="text-xs text-slate-600">vista-bella-inverno.csv</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700">
          92% confianca
        </span>
      </div>

      <div className="grid divide-y divide-slate-100">
        {[
          ['VB-CAM-ALG-PT-M', 'Camiseta Algodao Premium Preta M', 'Duplicado'],
          ['VB-CAL-JOG-BG-40', 'Calca Jogger Fem Bege Tam 40', 'Variacao'],
          ['VB-BLZ-LIN-OW-GG', 'Blazer de Linho Off White GG', 'Similar'],
        ].map(([sku, title, status]) => (
          <div className="grid grid-cols-[150px_minmax(0,1fr)_86px] gap-3 px-4 py-3 text-sm" key={sku}>
            <span className="font-semibold text-slate-800">{sku}</span>
            <span className="truncate text-slate-600">{title}</span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-center text-xs font-medium text-slate-700">
              {status}
            </span>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="grid gap-3 border-t border-slate-100 p-4 md:grid-cols-3">
          {[
            ['1.842', 'produtos'],
            ['37', 'duplicados'],
            ['24', 'grupos'],
          ].map(([value, label]) => (
            <div className="rounded-lg bg-slate-50 p-3" key={label}>
              <p className="text-xl font-semibold text-slate-950">{value}</p>
              <p className="text-xs text-slate-600">{label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
