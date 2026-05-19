import { useMemo, useState } from 'react'
import { CatalogContext } from './catalogContextValue'

export function CatalogProvider({ children }) {
  const [fileName, setFileName] = useState('')
  const [products, setProducts] = useState([])
  const [findings, setFindings] = useState([])
  const [productGroups, setProductGroups] = useState([])
  const [error, setError] = useState('')

  const value = useMemo(() => {
    return {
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
    }
  }, [error, fileName, findings, productGroups, products])

  return (
    <CatalogContext.Provider value={value}>
      {children}
    </CatalogContext.Provider>
  )
}
