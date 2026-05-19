import Papa from 'papaparse'

export function parseCsvFile(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: normalizeHeader,
      complete: (result) => {
        if (result.errors.length > 0) {
          reject(new Error(result.errors[0].message || 'Nao foi possivel processar o CSV.'))
          return
        }

        const rows = result.data.filter((row) => {
          return Object.values(row).some((value) => String(value || '').trim())
        })

        if (rows.length === 0) {
          reject(new Error('O CSV nao possui produtos validos.'))
          return
        }

        resolve(rows)
      },
      error: () => {
        reject(new Error('Nao foi possivel ler o arquivo CSV.'))
      },
    })
  })
}

function normalizeHeader(header) {
  return header
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '_')
}
