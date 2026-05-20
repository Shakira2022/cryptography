'use client'

import type { ComponentType } from 'react'
import { Key, Binary, Cpu, Shuffle } from 'lucide-react'
import type { AlgorithmId } from '@/lib/cipher-info'
import { cn } from '@/lib/utils'

const icons: Record<AlgorithmId, ComponentType<{ className?: string }>> = {
  vigenere: Key,
  columnar: Binary,
  vernam: Cpu,
  own: Shuffle,
}

const cards: { id: AlgorithmId; name: string; tag: string }[] = [
  { id: 'vigenere', name: 'Vigenère', tag: 'Substitution' },
  { id: 'columnar', name: 'Columnar', tag: 'Transposition' },
  { id: 'vernam', name: 'Vernam', tag: 'One-Time Pad' },
  { id: 'own', name: 'Position Shift Cipher', tag: 'Custom Cipher' },
]

interface Props {
  selected: AlgorithmId
  onChange: (id: AlgorithmId) => void
}

export function AlgorithmSelector({ selected, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {cards.map(({ id, name, tag }) => {
        const Icon = icons[id]
        const isActive = selected === id

        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={cn(
              'group relative flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all',
              isActive
                ? 'border-primary/60 bg-primary/10 shadow-lg shadow-primary/10 glow-border'
                : 'border-border/60 bg-card hover:border-primary/30 hover:bg-card/80'
            )}
          >
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-lg border transition-colors',
                isActive
                  ? 'border-primary/40 bg-primary/20 text-primary'
                  : 'border-border/60 bg-muted text-muted-foreground group-hover:border-primary/30 group-hover:text-primary'
              )}
            >
              <Icon className="h-4 w-4" />
            </div>

            <div>
              <p
                className={cn(
                  'text-sm font-semibold transition-colors',
                  isActive ? 'text-foreground' : 'text-foreground/80'
                )}
              >
                {name}
              </p>
              <p className="text-xs text-muted-foreground">{tag}</p>
            </div>

            {isActive && (
              <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-primary pulse-glow" />
            )}
          </button>
        )
      })}
    </div>
  )
}