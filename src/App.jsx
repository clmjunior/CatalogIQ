import { useMemo, useState } from 'react'
import { AppShell } from './components/layout/AppShell'
import { Button } from './components/ui/Button'
import { ToastStack } from './components/ui/ToastStack'
import { catalogSample } from './features/catalog/data/catalogSample'
import { CatalogSkeleton } from './features/catalog/components/CatalogSkeleton'
import { DashboardOverview } from './features/catalog/components/DashboardOverview'
import { EmptyState } from './features/catalog/components/EmptyState'
import { FileUploader } from './features/catalog/components/FileUploader'
import { FindingsTable } from './features/catalog/components/FindingsTable'
import { ProductPreview } from './features/catalog/components/ProductPreview'
import { ProductGroups } from './features/catalog/components/ProductGroups'
import { useCatalogAnalyzer } from './features/catalog/hooks/useCatalogAnalyzer'
import { exportGroupsToCsv } from './features/catalog/services/groupCsvExporter'
import { LandingPage } from './features/marketing/components/LandingPage'
import { useNotifications } from './hooks/useNotifications'

const catalogSections = [
  { id: 'overview', label: 'Visao geral' },
  { id: 'products', label: 'Produtos' },
  { id: 'groups', label: 'Grupos sugeridos' },
  { id: 'issues', label: 'Inconsistencias' },
  { id: 'export', label: 'Exportacao' },
]

const pageSizes = {
  groups: 20,
  issues: 50,
  products: 50,
}

function App() {
  const [currentView, setCurrentView] = useState('landing')
  const [activeCatalogSection, setActiveCatalogSection] = useState('overview')
  const [productFilter, setProductFilter] = useState('all')
  const [groupPage, setGroupPage] = useState(1)
  const [issuePage, setIssuePage] = useState(1)
  const [productPage, setProductPage] = useState(1)
  const { dismissNotification, notifications, notify } = useNotifications()
  const {
    fileName,
    products,
    findings,
    productGroups,
    summary,
    error,
    isImporting,
    analyzeFile,
    analyzeRows,
    resetAnalysis,
    removeFromGroup,
  } = useCatalogAnalyzer()

  const hasResults = products.length > 0
  const productStatus = useMemo(() => {
    const groupedRows = new Set()
    const duplicateRows = new Set()
    const inconsistentRows = new Set()

    productGroups.forEach((group) => {
      group.products.forEach((product) => groupedRows.add(product.rowNumber))
    })

    findings.forEach((finding) => {
      if (['duplicate', 'similarity'].includes(finding.type)) {
        finding.products.forEach((product) => duplicateRows.add(product.rowNumber))
      }

      if (finding.type === 'title') {
        finding.products.forEach((product) => inconsistentRows.add(product.rowNumber))
      }
    })

    return { duplicateRows, groupedRows, inconsistentRows }
  }, [findings, productGroups])
  const filteredProducts = useMemo(() => {
    const { duplicateRows, groupedRows, inconsistentRows } = productStatus

    return products.filter((product) => {
      if (productFilter === 'grouped') return groupedRows.has(product.rowNumber)
      if (productFilter === 'ungrouped') return !groupedRows.has(product.rowNumber)
      if (productFilter === 'duplicates') return duplicateRows.has(product.rowNumber)
      if (productFilter === 'inconsistent') return inconsistentRows.has(product.rowNumber)
      return true
    })
  }, [productFilter, productStatus, products])
  const productFilterOptions = useMemo(() => {
    const { duplicateRows, groupedRows, inconsistentRows } = productStatus

    return [
      { id: 'all', label: 'Todos', count: products.length },
      { id: 'grouped', label: 'Agrupados', count: products.filter((product) => groupedRows.has(product.rowNumber)).length },
      { id: 'ungrouped', label: 'Sem grupo', count: products.filter((product) => !groupedRows.has(product.rowNumber)).length },
      { id: 'duplicates', label: 'Duplicados', count: products.filter((product) => duplicateRows.has(product.rowNumber)).length },
      { id: 'inconsistent', label: 'Inconsistentes', count: products.filter((product) => inconsistentRows.has(product.rowNumber)).length },
    ]
  }, [productStatus, products])
  const issueFindings = useMemo(() => {
    return findings.filter((finding) => finding.type !== 'variation')
  }, [findings])
  const productPagination = getPagination(filteredProducts, productPage, pageSizes.products)
  const groupPagination = getPagination(productGroups, groupPage, pageSizes.groups)
  const issuePagination = getPagination(issueFindings, issuePage, pageSizes.issues)

  async function handleFileSelect(file) {
    if (!file) return

    const response = await analyzeFile(file)

    if (response?.ok) {
      setActiveCatalogSection('overview')
      resetPagination()
      notify({
        type: 'success',
        title: 'CSV importado',
        message: `${response.result.products.length} produtos analisados. Revise os grupos detectados e exporte o resultado quando estiver pronto.`,
      })
      return
    }

    notify({
      type: 'error',
      title: 'Falha no upload',
      message: response?.message || 'Nao foi possivel importar o CSV. Verifique se o arquivo tem cabecalho e colunas de produto.',
    })
  }

  function handleDemoAnalysis() {
    const result = analyzeRows(catalogSample, 'vista-bella-inverno.csv')
    setActiveCatalogSection('overview')
    resetPagination()

    notify({
      type: 'success',
      title: 'Demo carregada',
      message: `${result.groups.length} grupos detectados na loja Vista Bella. Expanda um grupo para revisar os produtos.`,
    })
  }

  function handleLandingDemo() {
    handleDemoAnalysis()
    setCurrentView('app')
  }

  function handleResetAnalysis() {
    resetAnalysis()
    setActiveCatalogSection('overview')
    setProductFilter('all')
    resetPagination()
    notify({
      type: 'info',
      title: 'Analise limpa',
      message: 'O dashboard voltou ao estado inicial.',
    })
  }

  function handleRemoveFromGroup(groupId, productRowNumber) {
    removeFromGroup(groupId, productRowNumber)
    notify({
      type: 'success',
      title: 'Produto removido',
      message: `Linha ${productRowNumber} removida do agrupamento. Exporte novamente para refletir a revisao.`,
    })
  }

  function handleExportGroups() {
    exportGroupsToCsv(productGroups)
    handleExportComplete()
  }

  function handleExportComplete() {
    notify({
      type: 'success',
      title: 'CSV exportado',
      message: 'Os grupos revisados foram baixados em CSV.',
    })
  }

  function handleProductFilterChange(filterId) {
    setProductFilter(filterId)
    setProductPage(1)
  }

  function resetPagination() {
    setProductPage(1)
    setGroupPage(1)
    setIssuePage(1)
  }

  if (currentView === 'landing') {
    return (
      <LandingPage
        onOpenApp={() => setCurrentView('app')}
        onTryDemo={handleLandingDemo}
      />
    )
  }

  return (
    <AppShell>
      <ToastStack notifications={notifications} onDismiss={dismissNotification} />

      <section className="mb-6 flex flex-col gap-2">
        <p className="text-sm font-medium text-slate-600">CatalogIQ</p>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              Dashboard de catalogos ecommerce
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Monitore a qualidade do CSV importado e priorize ajustes antes de publicar.
            </p>
          </div>

          {hasResults && (
            <Button variant="secondary" onClick={handleResetAnalysis}>
              Limpar analise
            </Button>
          )}
        </div>
      </section>

      <section id="analise" className="mt-6 grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Importacao</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
                Envie um CSV para iniciar a analise.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Importe o catalogo, aguarde a analise automatica e revise os grupos antes de exportar.
              </p>
            </div>
          </div>

          <FileUploader error={error} isImporting={isImporting} onFileSelect={handleFileSelect} />

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span>Cabecalhos esperados: sku, title, brand, category, price.</span>
            <Button variant="ghost" onClick={handleDemoAnalysis}>
              Usar demo Vista Bella
            </Button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm">
          <p className="text-sm font-medium text-slate-600">Fluxo atual</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-950">Do CSV ao arquivo revisado</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-600">
            <p>1. O CSV e lido no navegador.</p>
            <p>2. Titulos sao normalizados e comparados.</p>
            <p>3. Grupos similares aparecem para revisao.</p>
            <p>4. O resultado revisado pode ser exportado.</p>
          </div>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
            <span className="text-slate-600">{hasResults ? 'Arquivo processado' : 'Aguardando arquivo'}</span>
            <p className="mt-1 break-words font-medium text-slate-950">{fileName || 'Nenhum CSV selecionado ainda'}</p>
          </div>
        </div>
      </section>

      {isImporting ? (
        <CatalogSkeleton />
      ) : hasResults ? (
        <CatalogWorkspace
          activeSection={activeCatalogSection}
          filteredProducts={productPagination.items}
          findings={issuePagination.items}
          groups={groupPagination.items}
          groupPagination={groupPagination}
          issuePagination={issuePagination}
          onExport={handleExportGroups}
          onFilterChange={handleProductFilterChange}
          onGroupPageChange={setGroupPage}
          onIssuePageChange={setIssuePage}
          onProductPageChange={setProductPage}
          onRemoveFromGroup={handleRemoveFromGroup}
          onSectionChange={setActiveCatalogSection}
          productFilter={productFilter}
          productFilterOptions={productFilterOptions}
          productPagination={productPagination}
          summary={summary}
        />
      ) : (
        <EmptyState />
      )}
    </AppShell>
  )
}

function CatalogWorkspace({
  activeSection,
  filteredProducts,
  findings,
  groupPagination,
  groups,
  issuePagination,
  onExport,
  onFilterChange,
  onGroupPageChange,
  onIssuePageChange,
  onProductPageChange,
  onRemoveFromGroup,
  onSectionChange,
  productFilter,
  productFilterOptions,
  productPagination,
  summary,
}) {
  return (
    <section className="mt-6 flex h-[calc(100svh-7rem)] min-h-[620px] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="shrink-0 border-b border-slate-200 bg-white">
        <div className="flex gap-2 overflow-x-auto px-4 py-3">
        {catalogSections.map((section) => (
          <button
            className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition ${
              activeSection === section.id
                ? 'bg-slate-950 text-white'
                : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
            }`}
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            type="button"
          >
            {section.label}
          </button>
        ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden bg-slate-50 p-4 sm:p-5">
        {activeSection === 'overview' && (
          <div className="h-full overflow-auto">
            <div className="grid gap-5">
            <DashboardOverview summary={summary} />
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600 shadow-sm">
              Comece revisando os grupos sugeridos. Depois confira inconsistencias e exporte o CSV final.
            </div>
            </div>
          </div>
        )}

        {activeSection === 'products' && (
          <DataPanel>
            <PaginationControls pagination={productPagination} onPageChange={onProductPageChange} />
            <ProductPreview
              filterOptions={productFilterOptions}
              onFilterChange={onFilterChange}
              products={filteredProducts}
              selectedFilter={productFilter}
              totalProducts={productPagination.totalItems}
            />
          </DataPanel>
        )}

        {activeSection === 'groups' && (
          <DataPanel>
            <PaginationControls pagination={groupPagination} onPageChange={onGroupPageChange} />
            <ProductGroups
              groups={groups}
              onExport={onExport}
              onRemoveProduct={onRemoveFromGroup}
              totalGroups={groupPagination.totalItems}
            />
          </DataPanel>
        )}

        {activeSection === 'issues' && (
          <DataPanel>
            <PaginationControls pagination={issuePagination} onPageChange={onIssuePageChange} />
            <FindingsTable findings={findings} totalFindings={issuePagination.totalItems} />
          </DataPanel>
        )}

        {activeSection === 'export' && (
          <div className="h-full overflow-auto">
            <ExportPanel groupCount={groupPagination.totalItems} onExport={onExport} productCount={summary.totalProducts} />
          </div>
        )}
      </div>
    </section>
  )
}

function DataPanel({ children }) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      {children}
    </div>
  )
}

function PaginationControls({ onPageChange, pagination }) {
  return (
    <div className="sticky top-0 z-20 flex shrink-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600">
        {pagination.totalItems} itens · pagina {pagination.currentPage} de {pagination.totalPages}
      </p>
      <div className="flex items-center gap-2">
        <Button
          disabled={pagination.currentPage <= 1}
          variant="secondary"
          onClick={() => onPageChange(pagination.currentPage - 1)}
        >
          Anterior
        </Button>
        <Button
          disabled={pagination.currentPage >= pagination.totalPages}
          variant="secondary"
          onClick={() => onPageChange(pagination.currentPage + 1)}
        >
          Proxima
        </Button>
      </div>
    </div>
  )
}

function ExportPanel({ groupCount, onExport, productCount }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-950">Exportacao</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
        Baixe os grupos revisados em CSV depois de validar os agrupamentos sugeridos.
      </p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-600">Produtos analisados</p>
          <p className="mt-1 text-2xl font-semibold text-slate-950">{productCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-600">Grupos para exportar</p>
          <p className="mt-1 text-2xl font-semibold text-slate-950">{groupCount}</p>
        </div>
      </div>

      <div className="mt-5">
        <Button disabled={groupCount === 0} onClick={onExport}>
          Exportar grupos CSV
        </Button>
      </div>
    </section>
  )
}

function getPagination(items, page, pageSize) {
  const totalItems = items.length
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const currentPage = Math.min(Math.max(1, page), totalPages)
  const startIndex = (currentPage - 1) * pageSize
  const endIndex = startIndex + pageSize

  return {
    currentPage,
    items: items.slice(startIndex, endIndex),
    pageSize,
    totalItems,
    totalPages,
  }
}

export default App
