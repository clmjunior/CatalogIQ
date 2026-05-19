import { findSimilarProducts } from './productSimilarity'

export function createProductGroups(products, options = {}) {
  const matches = options.matches || findSimilarProducts(products, { includeExact: true })

  const parentByProduct = new Map()

  products.forEach((product) => {
    parentByProduct.set(product.rowNumber, product.rowNumber)
  })

  matches.forEach((match) => {
    union(parentByProduct, match.firstProduct.rowNumber, match.secondProduct.rowNumber)
  })

  const productsByRoot = new Map()

  products.forEach((product) => {
    const root = findRoot(parentByProduct, product.rowNumber)
    const group = productsByRoot.get(root) || []
    group.push(product)
    productsByRoot.set(root, group)
  })

  return [...productsByRoot.values()]
    .filter((groupProducts) => groupProducts.length > 1)
    .map((groupProducts, index) => buildGroup(groupProducts, matches, index))
    .sort((current, next) => next.confidence - current.confidence)
}

export function removeProductFromGroup(groups, groupId, productRowNumber) {
  return groups
    .map((group) => {
      if (group.id !== groupId) return group

      const products = group.products.filter((product) => product.rowNumber !== productRowNumber)

      return {
        ...group,
        products,
      }
    })
    .filter((group) => group.products.length > 1)
}

function buildGroup(products, matches, index) {
  const rowNumbers = new Set(products.map((product) => product.rowNumber))
  const groupMatches = matches.filter((match) => {
    return rowNumbers.has(match.firstProduct.rowNumber) && rowNumbers.has(match.secondProduct.rowNumber)
  })
  const confidence = calculateConfidence(groupMatches, products.length)

  return {
    id: `group-${index + 1}-${products.map((product) => product.rowNumber).join('-')}`,
    name: `Grupo ${index + 1}`,
    confidence,
    products,
    matches: groupMatches,
  }
}

function calculateConfidence(matches, productCount) {
  if (matches.length === 0) return 0

  const totalScore = matches.reduce((total, match) => total + match.score, 0)
  const averageScore = totalScore / matches.length
  const possiblePairs = productCount * (productCount - 1) / 2
  const groupDensity = possiblePairs > 0 ? matches.length / possiblePairs : 0

  // Confiança do grupo combina qualidade média dos pares com densidade.
  // Assim, grupos onde todos se parecem entre si ficam acima de grupos unidos por um único elo fraco.
  return Number(((averageScore * 0.85) + (groupDensity * 0.15)).toFixed(2))
}

function union(parentByProduct, firstRowNumber, secondRowNumber) {
  const firstRoot = findRoot(parentByProduct, firstRowNumber)
  const secondRoot = findRoot(parentByProduct, secondRowNumber)

  if (firstRoot !== secondRoot) {
    parentByProduct.set(secondRoot, firstRoot)
  }
}

function findRoot(parentByProduct, rowNumber) {
  const parent = parentByProduct.get(rowNumber)

  if (parent === rowNumber) return parent

  const root = findRoot(parentByProduct, parent)
  parentByProduct.set(rowNumber, root)
  return root
}
