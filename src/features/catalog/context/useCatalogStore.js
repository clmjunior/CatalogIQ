import { useContext } from 'react'
import { CatalogContext } from './catalogContextValue'

export function useCatalogStore() {
  const context = useContext(CatalogContext)

  if (!context) {
    throw new Error('useCatalogStore deve ser usado dentro de CatalogProvider.')
  }

  return context
}
