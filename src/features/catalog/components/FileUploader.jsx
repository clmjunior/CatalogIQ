import { useState } from 'react'

export function FileUploader({ error, isImporting = false, onFileSelect }) {
  const [isDragging, setIsDragging] = useState(false)

  function handleDragOver(event) {
    event.preventDefault()
    setIsDragging(true)
  }

  function handleDragLeave(event) {
    event.preventDefault()
    setIsDragging(false)
  }

  function handleDrop(event) {
    event.preventDefault()
    setIsDragging(false)
    onFileSelect(event.dataTransfer.files[0])
  }

  function handleChange(event) {
    onFileSelect(event.target.files[0])
    event.target.value = ''
  }

  return (
    <div>
      <label
        className={`flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-8 text-center transition duration-200 ${
          isDragging
            ? 'border-slate-900 bg-slate-100 ring-4 ring-slate-200'
            : 'border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
        }`}
        htmlFor="catalog-file"
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-600 shadow-sm">
          {isImporting ? 'Importando' : 'Upload CSV'}
        </span>
        <span className="mt-4 text-lg font-semibold text-slate-950">
          {isDragging ? 'Solte o CSV para iniciar a analise' : 'Arraste o CSV ou selecione um arquivo'}
        </span>
        <span className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
          {isImporting
            ? 'Lendo linhas, normalizando titulos e calculando similaridade entre produtos...'
            : 'Use um CSV com cabecalhos como sku, title, brand, category e price.'}
        </span>
        {isImporting && (
          <span className="mt-4 h-2 w-44 overflow-hidden rounded-full bg-slate-200">
            <span className="block h-full w-1/2 rounded-full bg-slate-900 loading-bar" />
          </span>
        )}
        <input
          accept=".csv,text/csv"
          className="sr-only"
          id="catalog-file"
          onChange={handleChange}
          type="file"
        />
      </label>

      {error && (
        <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {error} Confira o formato do arquivo e tente novamente.
        </p>
      )}
    </div>
  )
}
