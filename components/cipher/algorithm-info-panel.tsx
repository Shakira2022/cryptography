'use client'

import { Info, CheckCircle } from 'lucide-react'
import type { AlgorithmInfo } from '@/lib/cipher-info'

interface Props {
  info: AlgorithmInfo
}

export function AlgorithmInfoPanel({ info }: Props) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5">
      <div className="mb-4 flex items-start gap-3">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
          <Info className="h-4 w-4 text-primary" />
        </div>
        <div>
          <div className="mb-0.5 flex items-center gap-2">
            <h3 className="text-sm font-semibold text-foreground">{info.name}</h3>
            <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-xs text-primary">
              {info.tag}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{info.description}</p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">How it works</p>
        {info.howItWorks.map((step, i) => (
          <div key={i} className="flex items-start gap-2.5">
            <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/60" />
            <p className="text-xs leading-relaxed text-muted-foreground">{step}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
