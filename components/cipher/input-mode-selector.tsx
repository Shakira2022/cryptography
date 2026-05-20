'use client'

import { MessageSquare, FileUp } from 'lucide-react'
import { cn } from '@/lib/utils'

export type InputMode = 'text' | 'file'

interface Props {
  mode: InputMode
  onChange: (mode: InputMode) => void
  fileDisabled?: boolean
}

export function InputModeSelector({ mode, onChange, fileDisabled }: Props) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => onChange('text')}
        className={cn(
          'flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all',
          mode === 'text'
            ? 'border-primary/50 bg-primary/10 text-primary'
            : 'border-border/60 bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground'
        )}
      >
        <MessageSquare className="h-4 w-4" />
        Type Message
      </button>
      <button
        onClick={() => !fileDisabled && onChange('file')}
        disabled={fileDisabled}
        title={fileDisabled ? 'This algorithm does not support binary file encryption.' : undefined}
        className={cn(
          'flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-all',
          mode === 'file'
            ? 'border-primary/50 bg-primary/10 text-primary'
            : 'border-border/60 bg-card text-muted-foreground hover:border-primary/30 hover:text-foreground',
          fileDisabled && 'cursor-not-allowed opacity-40'
        )}
      >
        <FileUp className="h-4 w-4" />
        Upload File
      </button>
    </div>
  )
}
