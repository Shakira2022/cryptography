'use client'

import { useState } from 'react'
import { Copy, Check, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  output: string
  outputFile: { name: string; bytes: Uint8Array } | null
  mode: 'encrypt' | 'decrypt'
  isError: boolean
}

export function OutputPanel({ output, outputFile, mode, isError }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (!output) return

    await navigator.clipboard.writeText(output)

    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    if (!outputFile) return

    const blob = new Blob([outputFile.bytes], {
      type: 'application/octet-stream',
    })

    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')

    a.href = url
    a.download = outputFile.name
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)

    URL.revokeObjectURL(url)
  }

  const isEmpty = !output && !outputFile

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">Output</span>

          {!isEmpty && !isError && (
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-xs font-medium',
                mode === 'encrypt'
                  ? 'bg-primary/10 text-primary'
                  : 'bg-crypto-success/10 text-crypto-success'
              )}
            >
              {mode === 'encrypt' ? 'Encrypted' : 'Decrypted'}
            </span>
          )}

          {isError && (
            <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">
              Error
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {output && !isError && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card px-3 py-1.5 text-xs text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-crypto-success" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          )}

          {outputFile && !isError && (
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary transition-all hover:bg-primary/20"
            >
              <Download className="h-3.5 w-3.5" />
              Download File
            </button>
          )}
        </div>
      </div>

      <div
        className={cn(
          'min-h-[160px] overflow-auto rounded-xl border p-4 font-mono text-sm leading-relaxed transition-all',
          isEmpty
            ? 'border-border/40 bg-muted/20 text-muted-foreground'
            : isError
              ? 'border-destructive/40 bg-destructive/5 text-destructive'
              : mode === 'encrypt'
                ? 'border-primary/30 bg-primary/5 text-foreground glow-border'
                : 'border-crypto-success/30 bg-crypto-success/5 text-foreground'
        )}
      >
        {isEmpty ? (
          <span className="select-none text-xs text-muted-foreground/60">
            Output will appear here after you run the cipher...
          </span>
        ) : (
          <div className="flex flex-col gap-4">
            {output && (
              <span
                className={cn(
                  isError ? 'text-destructive' : 'text-foreground',
                  'break-all whitespace-pre-wrap'
                )}
              >
                {output}
              </span>
            )}

            {outputFile && !isError && (
              <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/50 bg-background/40 px-4 py-6 text-center">
                <Download className="h-8 w-8 text-primary" />

                <div>
                  <p className="font-sans text-sm font-medium text-foreground">
                    {outputFile.name}
                  </p>
                  <p className="font-sans text-xs text-muted-foreground">
                    {outputFile.bytes.length.toLocaleString()} bytes · Ready to download
                  </p>
                </div>

              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}