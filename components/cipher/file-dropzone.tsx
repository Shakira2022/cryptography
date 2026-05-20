'use client'

import { useRef, useState, type DragEvent } from 'react'
import { UploadCloud, File, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  file: File | null
  onFile: (file: File | null) => void
}

export function FileDropzone({ file, onFile }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) onFile(dropped)
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) onFile(f)
        }}
      />

      {!file ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-10 text-center transition-all',
            dragging
              ? 'border-primary bg-primary/10'
              : 'border-border/60 bg-muted/30 hover:border-primary/40 hover:bg-muted/50'
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/60 bg-card shadow-sm">
            <UploadCloud className={cn('h-6 w-6 transition-colors', dragging ? 'text-primary' : 'text-muted-foreground')} />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {dragging ? 'Drop your file here' : 'Drag & drop or click to upload'}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Any file type supported — documents, images, binaries</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl border border-primary/30 bg-primary/5 p-4 glow-border">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-card">
              <File className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-muted-foreground">{formatSize(file.size)}</p>
            </div>
          </div>
          <button
            onClick={() => { onFile(null); if (inputRef.current) inputRef.current.value = '' }}
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-border/60 bg-card text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
