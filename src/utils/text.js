import { normalizeProductTitle } from './normalizeProductTitle'

export function compactText(value) {
  return normalizeProductTitle(value)
}

export function normalizeTitle(value) {
  return normalizeProductTitle(value)
}

export function titleStem(value) {
  return compactText(value)
    .split(' ')
    .filter((word) => !isVariationToken(word))
    .slice(0, 6)
    .join(' ')
}

function isVariationToken(word) {
  return [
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
  ].includes(word)
}
