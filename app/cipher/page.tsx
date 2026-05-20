import { Shield } from 'lucide-react'
import Link from 'next/link'
import { CipherWorkspace } from '@/components/cipher/cipher-workspace'

export default function CipherPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />


      {/* Main workspace */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-6">
        <CipherWorkspace />
      </main>
    </div>
  )
}
