import Link from 'next/link'
import { Shield, Lock, Key, FileCode, ArrowRight, Cpu, Binary, RefreshCw, Shuffle } from 'lucide-react'

const algorithms = [
  {
    name: 'Vigenère',
    tag: 'Substitution',
    description:
      'A polyalphabetic substitution cipher that uses a keyword to shift each character independently, defeating simple frequency analysis.',
    icon: Key,
    color: 'from-cyan-500/20 to-blue-500/10',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/10',
  },
  {
    name: 'Columnar Transposition',
    tag: 'Transposition',
    description:
      'Rearranges plaintext characters by writing them into a grid and reading columns in a key-defined order.',
    icon: Binary,
    color: 'from-teal-500/20 to-cyan-500/10',
    border: 'border-teal-500/30',
    glow: 'shadow-teal-500/10',
  },
  {
    name: 'Vernam',
    tag: 'One-Time Pad',
    description:
      'XOR-based cipher inspired by the original one-time pad. Each byte of plaintext is combined with a repeating key for provable security.',
    icon: Cpu,
    color: 'from-blue-500/20 to-indigo-500/10',
    border: 'border-blue-500/30',
    glow: 'shadow-blue-500/10',
  },
  
  {
    name: 'Position Shift Cipher',
    tag: 'Custom Cipher',
    description:
      'A custom cipher that shifts each letter using the key plus its position, then reverses the shifted text in blocks based on the same key.',
    icon: Shuffle,
    color: 'from-indigo-500/20 to-blue-500/10',
    border: 'border-indigo-500/30',
    glow: 'shadow-indigo-500/10',
  },
]

const features = [
  {
    icon: FileCode,
    title: 'Text & File Support',
    desc: 'Encrypt typed messages or upload any file type  documents, images. Download the encrypted output instantly.',
  },
  {
    icon: Lock,
    title: 'Client-Side Only',
    desc: 'All cryptographic operations run entirely in your browser. No data is ever sent to a server.',
  },
  {
    icon: Shield,
    title: 'Four Algorithms',
    desc: 'Choose from Vigenère, Columnar Transposition, Vernam, and Possision Shift each with full encrypt & decrypt support.',
  },
]

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">

       <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[600px] w-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="pointer-events-none absolute left-0 right-0 h-px bg-primary/30 blur-sm scan-line" />

      <section className="relative z-10 mx-auto max-w-5xl px-6 pb-20 pt-24 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary pulse-glow" />
          ITRI 615 Cryptography Project
        </div>

        <h1 className="glow-text mb-6 text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">
          Classical Ciphers,{' '}
          <br />
          <span className="text-primary">Modern Interface</span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Encrypt and decrypt messages or files using four classical cryptography algorithms.
          All operations run client-side your data never leaves your device.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/cipher"
            className="group flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30"
          >
            Start Encrypting
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

      </section>

      <section id="algorithms" className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground">Four Algorithms</h2>
          <p className="text-muted-foreground">
            Each cipher implements full encrypt and decrypt functionality with configurable keys.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {algorithms.map((algo) => (
            <div
              key={algo.name}
              className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${algo.color} ${algo.border} p-6 shadow-xl ${algo.glow} transition-all hover:scale-[1.02] hover:shadow-2xl`}
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <algo.icon className="h-5 w-5 text-foreground" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted-foreground">
                  {algo.tag}
                </span>
              </div>
              <h3 className="mb-2 text-base font-semibold text-foreground">{algo.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{algo.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-4xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>7

      <footer className="relative z-10 border-t border-border/60 px-8 py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2 font-mono text-sm text-muted-foreground">
            <Shield className="h-4 w-4 text-primary" />
            Cipher<span className="text-primary">Lab</span>
          </div>
          <p className="text-xs text-muted-foreground">ITRI 615 · Cryptography Project · 2026</p>
        </div>
      </footer>
    </main>
  )
}
