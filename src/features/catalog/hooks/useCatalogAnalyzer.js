import { useMemo, useState } from 'react'
import { useCatalogStore } from '../context/useCatalogStore'
import { analyzeCatalog } from '../services/catalogAnalyzer'
import { parseCsvFile } from '../services/csvImporter'
import { removeProductFromGroup } from '../services/productGrouping'

export function useCatalogAnalyzer() {
  const {
    fileName,
    products,
    findings,
    productGroups,
    error,
    setFileName,
    setProducts,
    setFindings,
    setProductGroups,
    setError,
  } = useCatalogStore()
  const [isImporting, setIsImporting] = useState(false)

  const summary = useMemo(() => {
    return {
      totalProducts: products.length,
      duplicateCount: findings.filter((finding) => ['duplicate', 'similarity'].includes(finding.type)).length,
      groupCount: productGroups.length,
      inconsistencyCount: findings.filter((finding) => finding.type === 'title').length,
    }
  }, [findings, productGroups.length, products.length])

  function analyzeRows(rows, name = 'catalogo.csv') {
    const result = analyzeCatalog(rows)

    setFileName(name)
    setProducts(result.products)
    setFindings(result.findings)
    setProductGroups(result.groups)
    setError('')

    return result
  }

  async function analyzeFile(file) {
    if (!file) return

    const isCsv = file.name.toLowerCase().endsWith('.csv') || file.type === 'text/csv'

    if (!isCsv) {
      const message = 'Selecione um arquivo CSV valido.'
      setError(message)
      return { ok: false, message }
    }

    setIsImporting(true)

    try {
      const rows = await parseCsvFile(file)
      await waitForPaint()
      const result = analyzeRows(rows, file.name)
      return { ok: true, result }
    } catch (currentError) {
      const message = currentError.message || 'Nao foi possivel ler o CSV.'
      setError(message)
      return { ok: false, message }
    } finally {
      setIsImporting(false)
    }
  }

  function resetAnalysis() {
    setFileName('')
    setProducts([])
    setFindings([])
    setProductGroups([])
    setError('')
  }

  function removeFromGroup(groupId, productRowNumber) {
    setProductGroups((currentGroups) => {
      return removeProductFromGroup(currentGroups, groupId, productRowNumber)
    })
  }

  return {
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
  }
}

function waitForPaint() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 0)
  })
}
