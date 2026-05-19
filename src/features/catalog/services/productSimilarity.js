import { normalizeProductTitle } from '../../../utils/normalizeProductTitle'

const DEFAULT_OPTIONS = {
  includeExact: false,
  maxBucketSize: 80,
  maxMatches: 1200,
  maxNeighbors: 12,
  minScore: 0.78,
  categoryWeight: 0.1,
  prefixWeight: 0.15,
  textWeight: 0.3,
  tokenWeight: 0.45,
}

const WEAK_TOKENS = new Set([
  'com',
  'da',
  'de',
  'do',
  'em',
  'kit',
  'para',
  'por',
])

const VARIATION_TOKENS = new Set([
  'azul',
  'branco',
  'cinza',
  'g',
  'gg',
  'grande',
  'm',
  'medio',
  'p',
  'pequeno',
  'preto',
  'rosa',
  'vermelho',
  'verde',
  'xl',
  'xs',
])

export function findSimilarProducts(products, options = {}) {
  const settings = { ...DEFAULT_OPTIONS, ...options }
  const candidates = products
    .filter((product) => product.title)
    .map(prepareProduct)
  const pairs = buildCandidatePairs(candidates, settings)
  const matches = []

  pairs.forEach(([firstProduct, secondProduct]) => {
    const result = comparePreparedProducts(firstProduct, secondProduct, settings)

    if (isReliableMatch(result, settings)) {
      matches.push(result)
    }
  })

  return matches
    .sort((current, next) => next.score - current.score)
    .slice(0, settings.maxMatches)
}

export function compareProducts(firstProduct, secondProduct, options = {}) {
  const settings = { ...DEFAULT_OPTIONS, ...options }
  return comparePreparedProducts(prepareProduct(firstProduct), prepareProduct(secondProduct), settings)
}

function comparePreparedProducts(firstPrepared, secondPrepared, settings) {
  const textScore = calculateTextSimilarity(firstPrepared.normalizedTitle, secondPrepared.normalizedTitle)
  const tokenScore = calculateTokenSimilarity(firstPrepared.tokens, secondPrepared.tokens)
  const coverageScore = calculateCoverageScore(firstPrepared.tokens, secondPrepared.tokens)
  const prefixScore = calculatePrefixSimilarity(firstPrepared.tokens, secondPrepared.tokens)
  const brandSignal = calculateBrandSignal(firstPrepared.normalizedBrand, secondPrepared.normalizedBrand)
  const categoryScore = calculateFieldScore(firstPrepared.normalizedCategory, secondPrepared.normalizedCategory)

  // O score combina tres perspectivas:
  // 1. texto completo: captura titulos quase iguais com pequenas edicoes;
  // 2. tokens principais: evita depender da ordem exata das palavras;
  // 3. prefixo/categoria/marca: reduz falsos positivos entre produtos parecidos, mas de familias diferentes.
  const score = clampScore(
    (textScore * settings.textWeight) +
    (tokenScore * settings.tokenWeight) +
    (prefixScore * settings.prefixWeight) +
    (categoryScore * settings.categoryWeight) +
    brandSignal,
  )

  return {
    firstProduct: firstPrepared.product,
    secondProduct: secondPrepared.product,
    score: Number(score.toFixed(2)),
    signals: {
      coverageScore: Number(coverageScore.toFixed(2)),
      prefixScore: Number(prefixScore.toFixed(2)),
      textScore: Number(textScore.toFixed(2)),
      tokenScore: Number(tokenScore.toFixed(2)),
      brandSignal,
      categoryScore: Number(categoryScore.toFixed(2)),
      exactTitle: firstPrepared.normalizedTitle === secondPrepared.normalizedTitle,
    },
  }
}

function prepareProduct(product) {
  const normalizedTitle = normalizeProductTitle(product.title)
  const tokens = tokenizeTitle(normalizedTitle)
  const coreTokens = withoutVariationTokens(tokens)

  return {
    product,
    coreTokens,
    normalizedBrand: normalizeProductTitle(product.brand),
    normalizedCategory: normalizeProductTitle(product.category),
    normalizedTitle,
    tokens,
  }
}

function buildCandidatePairs(candidates, settings) {
  const pairsByKey = new Map()
  const buckets = buildBuckets(candidates)

  buckets.forEach((bucket) => {
    if (bucket.length < 2) return

    if (bucket.length <= settings.maxBucketSize) {
      addAllPairs(bucket, pairsByKey)
      return
    }

    addWindowedPairs(bucket, pairsByKey, settings.maxNeighbors)
  })

  return [...pairsByKey.values()]
}

function buildBuckets(candidates) {
  const buckets = new Map()

  candidates.forEach((candidate) => {
    getBlockingKeys(candidate).forEach((key) => {
      if (!key) return

      const bucket = buckets.get(key) || []
      bucket.push(candidate)
      buckets.set(key, bucket)
    })
  })

  return buckets
}

function getBlockingKeys(candidate) {
  const [firstToken, secondToken, thirdToken] = candidate.coreTokens
  const firstPair = [firstToken, secondToken].filter(Boolean).join('-')
  const firstTriple = [firstToken, secondToken, thirdToken].filter(Boolean).join('-')

  // Blocking reduz o custo: em vez de comparar todos com todos, comparamos itens que
  // compartilham marca/categoria e inicio do titulo, que normalmente representam familia/modelo.
  return [
    candidate.normalizedBrand && firstPair && `brand:${candidate.normalizedBrand}:${firstPair}`,
    candidate.normalizedCategory && firstPair && `category:${candidate.normalizedCategory}:${firstPair}`,
    firstTriple && `title:${firstTriple}`,
    candidate.normalizedTitle && `exact:${candidate.normalizedTitle}`,
  ]
}

function addAllPairs(bucket, pairsByKey) {
  for (let firstIndex = 0; firstIndex < bucket.length; firstIndex += 1) {
    for (let secondIndex = firstIndex + 1; secondIndex < bucket.length; secondIndex += 1) {
      addPair(bucket[firstIndex], bucket[secondIndex], pairsByKey)
    }
  }
}

function addWindowedPairs(bucket, pairsByKey, maxNeighbors) {
  const sortedBucket = [...bucket].sort((first, second) => {
    return first.normalizedTitle.localeCompare(second.normalizedTitle)
  })

  for (let firstIndex = 0; firstIndex < sortedBucket.length; firstIndex += 1) {
    const lastIndex = Math.min(sortedBucket.length, firstIndex + maxNeighbors + 1)

    for (let secondIndex = firstIndex + 1; secondIndex < lastIndex; secondIndex += 1) {
      addPair(sortedBucket[firstIndex], sortedBucket[secondIndex], pairsByKey)
    }
  }
}

function addPair(firstProduct, secondProduct, pairsByKey) {
  const firstRow = firstProduct.product.rowNumber
  const secondRow = secondProduct.product.rowNumber
  const key = firstRow < secondRow ? `${firstRow}:${secondRow}` : `${secondRow}:${firstRow}`

  pairsByKey.set(key, [firstProduct, secondProduct])
}

export function tokenizeTitle(title) {
  return normalizeProductTitle(title)
    .split(' ')
    .filter((token) => token.length > 1 && !WEAK_TOKENS.has(token))
}

export function calculateTokenSimilarity(firstTokens, secondTokens) {
  // Compara apenas tokens centrais do produto. Cores e tamanhos ajudam a identificar variacoes,
  // mas podem derrubar a similaridade de itens que pertencem a mesma familia.
  const firstSet = new Set(withoutVariationTokens(firstTokens))
  const secondSet = new Set(withoutVariationTokens(secondTokens))
  const union = new Set([...firstSet, ...secondSet])

  if (union.size === 0) return 0

  const intersectionSize = [...firstSet].filter((token) => secondSet.has(token)).length
  return intersectionSize / union.size
}

export function calculateCoverageScore(firstTokens, secondTokens) {
  // A cobertura exige que o menor titulo compartilhe boa parte dos tokens principais.
  // Isso evita pares com uma palavra comum, mas produtos diferentes.
  const firstCoreTokens = withoutVariationTokens(firstTokens)
  const secondCoreTokens = withoutVariationTokens(secondTokens)

  if (firstCoreTokens.length === 0 || secondCoreTokens.length === 0) return 0

  const firstSet = new Set(firstCoreTokens)
  const secondSet = new Set(secondCoreTokens)
  const sharedTokens = [...firstSet].filter((token) => secondSet.has(token)).length

  return Math.min(sharedTokens / firstSet.size, sharedTokens / secondSet.size)
}

export function calculatePrefixSimilarity(firstTokens, secondTokens) {
  // O inicio do titulo costuma carregar familia/modelo do produto.
  // Prefixos parecidos aumentam confianca sem impedir variacoes no final.
  const firstCoreTokens = withoutVariationTokens(firstTokens).slice(0, 3)
  const secondCoreTokens = withoutVariationTokens(secondTokens).slice(0, 3)

  if (firstCoreTokens.length === 0 || secondCoreTokens.length === 0) return 0

  const sharedPrefixTokens = firstCoreTokens.filter((token, index) => token === secondCoreTokens[index]).length
  return sharedPrefixTokens / Math.max(firstCoreTokens.length, secondCoreTokens.length)
}

export function calculateTextSimilarity(firstText, secondText) {
  if (!firstText || !secondText) return 0
  if (firstText === secondText) return 1

  const distance = levenshteinDistance(firstText, secondText)
  const longestLength = Math.max(firstText.length, secondText.length)

  return 1 - distance / longestLength
}

function levenshteinDistance(firstText, secondText) {
  const previousRow = Array.from({ length: secondText.length + 1 }, (_, index) => index)

  for (let firstIndex = 0; firstIndex < firstText.length; firstIndex += 1) {
    let previousDiagonal = previousRow[0]
    previousRow[0] = firstIndex + 1

    for (let secondIndex = 0; secondIndex < secondText.length; secondIndex += 1) {
      const insertCost = previousRow[secondIndex + 1] + 1
      const deleteCost = previousRow[secondIndex] + 1
      const replaceCost = previousDiagonal + (firstText[firstIndex] === secondText[secondIndex] ? 0 : 1)

      previousDiagonal = previousRow[secondIndex + 1]
      previousRow[secondIndex + 1] = Math.min(insertCost, deleteCost, replaceCost)
    }
  }

  return previousRow[secondText.length]
}

function calculateBrandSignal(firstBrand, secondBrand) {
  if (!firstBrand || !secondBrand) return 0
  return firstBrand === secondBrand ? 0.07 : -0.12
}

function calculateFieldScore(firstValue, secondValue) {
  if (!firstValue || !secondValue) return 0
  return firstValue === secondValue ? 1 : -0.25
}

function isReliableMatch(result, settings) {
  if (!settings.includeExact && result.signals.exactTitle) return false
  if (result.score < settings.minScore) return false

  const { coverageScore, tokenScore, textScore } = result.signals

  return (
    coverageScore >= 0.55 ||
    tokenScore >= 0.5 ||
    textScore >= 0.9
  )
}

function withoutVariationTokens(tokens) {
  return tokens.filter((token) => !VARIATION_TOKENS.has(token))
}

function clampScore(score) {
  return Math.max(0, Math.min(1, score))
}
