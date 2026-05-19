import { normalizeProductTitle } from '../../../utils/normalizeProductTitle'
import { titleStem } from '../../../utils/text'
import { createProductGroups } from './productGrouping'
import { findSimilarProducts } from './productSimilarity'

const TITLE_KEYS = ['title', 'titulo', 'name', 'nome', 'product_name']
const SKU_KEYS = ['sku', 'id', 'codigo', 'code']
const BRAND_KEYS = ['brand', 'marca']
const CATEGORY_KEYS = ['category', 'categoria', 'department', 'departamento']
const PRICE_KEYS = ['price', 'preco', 'valor']

export function analyzeCatalog(rows) {
  const products = rows.map(normalizeProduct)
  const similarityMatches = findSimilarProducts(products, { includeExact: true })
  const groups = createProductGroups(products, { matches: similarityMatches })
  const findings = [
    ...findDuplicates(products),
    ...findSimilarities(similarityMatches),
    ...findVariations(products),
    ...findTitleIssues(products),
  ]

  return { products, findings, groups }
}

function findSimilarities(matches) {
  return matches
    .filter(({ firstProduct, secondProduct }) => firstProduct.id !== secondProduct.id)
    .filter(({ signals }) => !signals.exactTitle)
    .map(({ firstProduct, secondProduct, score, signals }) => {
      return buildFinding(
        'similarity',
        'Possivel produto semelhante',
        [firstProduct, secondProduct],
        'Titulos e tokens indicam produtos iguais ou muito parecidos.',
        {
          score,
          signals,
        },
      )
    })
}

function normalizeProduct(row, index) {
  return {
    id: valueFrom(row, SKU_KEYS) || `linha-${index + 2}`,
    title: valueFrom(row, TITLE_KEYS),
    brand: valueFrom(row, BRAND_KEYS),
    category: valueFrom(row, CATEGORY_KEYS),
    price: valueFrom(row, PRICE_KEYS),
    rowNumber: index + 2,
  }
}

function findDuplicates(products) {
  const bySku = groupBy(products.filter((product) => product.id), (product) => product.id.toLowerCase())
  const byTitle = groupBy(
    products.filter((product) => product.title),
    (product) => normalizeProductTitle(product.title),
  )
  const findings = []

  Object.values(bySku).forEach((group) => {
    if (group.length > 1) {
      findings.push(buildFinding('duplicate', 'SKU duplicado', group, 'Produtos compartilham o mesmo SKU.'))
    }
  })

  Object.values(byTitle).forEach((group) => {
    if (group.length > 1) {
      findings.push(buildFinding('duplicate', 'Titulo duplicado', group, 'Produtos possuem o mesmo titulo normalizado.'))
    }
  })

  return findings
}

function findVariations(products) {
  const groups = groupBy(
    products.filter((product) => product.title),
    (product) => `${product.brand.toLowerCase()}-${titleStem(product.title)}`,
  )

  return Object.values(groups)
    .filter((group) => group.length > 1 && hasDifferentTitles(group))
    .map((group) => buildFinding(
      'variation',
      'Possivel familia de variacoes',
      group,
      'Titulos muito proximos podem representar cor, tamanho ou modelo.',
    ))
}

function findTitleIssues(products) {
  return products
    .filter((product) => {
      const title = product.title.trim()
      const normalized = normalizeProductTitle(title)

      return (
        !title ||
        title.length < 12 ||
        title === title.toUpperCase() ||
        /\s{2,}/.test(title) ||
        normalized.includes('sem titulo') ||
        normalized.includes('produto teste')
      )
    })
    .map((product) => buildFinding(
      'title',
      'Titulo inconsistente',
      [product],
      'Revise titulos vazios, curtos, em caixa alta ou com texto temporario.',
    ))
}

function buildFinding(type, title, products, description, metadata = {}) {
  return {
    id: `${type}-${products.map((product) => product.rowNumber).join('-')}`,
    type,
    title,
    description,
    products,
    severity: ['duplicate', 'similarity'].includes(type) ? 'Alta' : 'Media',
    metadata,
  }
}

function groupBy(items, getKey) {
  return items.reduce((groups, item) => {
    const key = getKey(item)
    groups[key] = groups[key] || []
    groups[key].push(item)
    return groups
  }, {})
}

function hasDifferentTitles(products) {
  return new Set(products.map((product) => normalizeProductTitle(product.title))).size > 1
}

function valueFrom(row, keys) {
  const key = keys.find((currentKey) => row[currentKey])
  return key ? row[key].trim() : ''
}
