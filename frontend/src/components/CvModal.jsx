import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import LiquidButton from './LiquidButton'
import { buildSummary } from '../services/summary'

const PDF_PATH = '/Charan-CV.pdf'

export default function CvModal({ onClose }) {
  const ref = useRef(null)
  const [copyState, setCopyState] = useState('Copy summary')
  const [hasPdf, setHasPdf] = useState(false)
  const summary = buildSummary()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()

    // show the PDF button only if the file really exists in public/
    const controller = new AbortController()
    fetch(PDF_PATH, { method: 'HEAD', signal: controller.signal })
      .then((res) => setHasPdf(res.ok && res.headers.get('content-type')?.includes('pdf')))
      .catch(() => {})
    return () => controller.abort()
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopyState('Copied')
    } catch {
      setCopyState('Select the text to copy')
    }
  }

  function downloadText() {
    const url = URL.createObjectURL(new Blob([summary], { type: 'text/plain;charset=utf-8' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'Guru-Charan-Summary.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="cv-title"
      className="m-auto w-[min(92vw,40rem)] rounded-xl border border-line bg-surface p-0 text-ink backdrop:bg-black/70"
    >
      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="cv-title" className="font-display text-2xl font-bold">
            Key credentials
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => ref.current.close()}
            className="rounded-lg p-2 text-muted hover:text-ink"
          >
            <X size={20} />
          </button>
        </div>

        <pre className="mt-4 max-h-[50svh] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-line bg-canvas p-4 font-mono text-xs leading-relaxed text-muted">
          {summary}
        </pre>

        <div className="mt-5 flex flex-wrap gap-3">
          <LiquidButton type="button" onClick={copy}>
            {copyState}
          </LiquidButton>
          <LiquidButton type="button" tone="system" onClick={downloadText}>
            Download .txt
          </LiquidButton>
          {hasPdf && (
            <LiquidButton href={PDF_PATH} tone="obsidian" download>
              Download PDF
            </LiquidButton>
          )}
        </div>
      </div>
    </dialog>
  )
}