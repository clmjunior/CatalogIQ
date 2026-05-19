const EXPORT_COLUMNS = [
  'group_id',
  'group_name',
  'group_confidence',
  'product_row',
  'sku',
  'title',
  'brand',
  'category',
  'price',
]

export function exportGroupsToCsv(groups, fileName = 'catalogiq-grupos.csv') {
  const csvContent = buildGroupsCsv(groups)
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

export function buildGroupsCsv(groups) {
  const rows = groups.flatMap((group) => {
    return group.products.map((product) => ({
      group_id: group.id,
      group_name: group.name,
      group_confidence: `${Math.round(group.confidence * 100)}%`,
      product_row: product.rowNumber,
      sku: product.id,
      title: product.title,
      brand: product.brand,
      category: product.category,
      price: product.price,
    }))
  })

  return [
    EXPORT_COLUMNS.join(','),
    ...rows.map((row) => EXPORT_COLUMNS.map((column) => escapeCsvValue(row[column])).join(',')),
  ].join('\n')
}

function escapeCsvValue(value) {
  const text = String(value ?? '')

  if (/[",\n\r]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`
  }

  return text
}
