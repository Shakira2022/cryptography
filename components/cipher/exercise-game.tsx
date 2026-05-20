'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import {
  Trophy, Star, Zap, ChevronRight, RefreshCw, CheckCircle2,
  XCircle, HelpCircle, Target, Flame, ArrowRight, SkipForward,
  BookOpen, ShieldCheck,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  CHALLENGES,
  DIFFICULTY_CONFIG,
  type Difficulty,
  type ExerciseChallenge,
} from '@/lib/exercise-data'
import {
  vigenereEncrypt,
  vigenereDecrypt,
  columnarEncrypt,
  columnarDecrypt,
  ownCipherEncrypt,
  ownCipherDecrypt,
  vernamDecrypt,
  vernamEncrypt,
} from '@/lib/ciphers'


function computeAnswer(challenge: ExerciseChallenge): string {
  const { algorithmId, plaintext, key, direction } = challenge

  try {
    if (algorithmId === 'vigenere') {
      return direction === 'encrypt'
        ? vigenereEncrypt(plaintext, key)
        : vigenereDecrypt(vigenereEncrypt(plaintext, key), key)
    }

    if (algorithmId === 'columnar') {
      return direction === 'encrypt'
        ? columnarEncrypt(plaintext, key)
        : columnarDecrypt(columnarEncrypt(plaintext, key), key)
    }

    if (algorithmId === 'vernam') {
      return direction === 'encrypt'
        ? vernamEncrypt(plaintext, key)
        : vernamDecrypt(vernamEncrypt(plaintext, key), key)
    }

    if (algorithmId === 'own') {
      return direction === 'encrypt'
        ? ownCipherEncrypt(plaintext, key)
        : ownCipherDecrypt(ownCipherEncrypt(plaintext, key), key)
    }

    return ''
  } catch {
    return ''
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const ALGO_LABELS: Record<string, string> = {
  vigenere: 'Vigenère',
  columnar: 'Columnar',
  vernam: 'Vernam',
  own: 'Position Shift',
}

function ScoreBar({
  score, streak, total, correct, wrong,
}: { score: number; streak: number; total: number; correct: number; wrong: number }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border/60 bg-card px-4 py-3">
      <div className="flex items-center gap-2">
        <Trophy className="h-4 w-4 text-crypto-warning" />
        <span className="font-mono text-sm font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">pts</span>
      </div>
      <div className="h-4 w-px bg-border/60" />
      <div className="flex items-center gap-2">
        <Flame className="h-4 w-4 text-crypto-danger" />
        <span className="font-mono text-sm font-bold text-foreground">{streak}</span>
        <span className="text-xs text-muted-foreground">streak</span>
      </div>
      <div className="h-4 w-px bg-border/60" />
      <div className="flex items-center gap-1.5">
        <CheckCircle2 className="h-3.5 w-3.5 text-crypto-success" />
        <span className="font-mono text-xs text-crypto-success">{correct}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <XCircle className="h-3.5 w-3.5 text-crypto-danger" />
        <span className="font-mono text-xs text-crypto-danger">{wrong}</span>
      </div>
      <div className="ml-auto text-xs text-muted-foreground">
        {total} attempted
      </div>
    </div>
  )
}

function DifficultyPicker({
  selected, onChange,
}: { selected: Difficulty; onChange: (d: Difficulty) => void }) {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard']
  return (
    <div className="grid grid-cols-3 gap-3">
      {difficulties.map((d) => {
        const cfg = DIFFICULTY_CONFIG[d]
        const isActive = selected === d
        return (
          <button
            key={d}
            onClick={() => onChange(d)}
            className={cn(
              'flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition-all',
              isActive
                ? 'border-primary/60 bg-primary/10 shadow-md shadow-primary/10'
                : 'border-border/60 bg-card hover:border-primary/30'
            )}
          >
            <div className="flex w-full items-center justify-between">
              <span className={cn('text-sm font-bold', isActive ? 'text-foreground' : cfg.color)}>
                {cfg.label}
              </span>
              <Star
                className={cn('h-3.5 w-3.5', isActive ? 'text-primary' : 'text-muted-foreground/40')}
                fill={isActive ? 'currentColor' : 'none'}
              />
            </div>
            <span className="text-xs text-muted-foreground">{cfg.description}</span>
            <span className={cn('font-mono text-xs font-semibold', isActive ? 'text-primary' : 'text-muted-foreground')}>
              +{cfg.points} pts/correct
            </span>
          </button>
        )
      })}
    </div>
  )
}

function FeedbackBadge({ correct }: { correct: boolean }) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all',
        correct
          ? 'border-crypto-success/40 bg-crypto-success/10 text-crypto-success'
          : 'border-crypto-danger/40 bg-crypto-danger/10 text-crypto-danger'
      )}
    >
      {correct ? (
        <>
          <CheckCircle2 className="h-4 w-4" />
          Correct! Well done.
        </>
      ) : null}
    </div>
  )
}


interface ChallengeCardProps {
  challenge: ExerciseChallenge
  answer: string
  onCorrect: () => void
  onWrong: () => void
  onSkip: () => void
}

function ChallengeCard({ challenge, answer, onCorrect, onWrong, onSkip }: ChallengeCardProps) {
  const [userInput, setUserInput] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setUserInput('')
    setSubmitted(false)
    setIsCorrect(false)
    setShowHint(false)
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [challenge.id])

  const handleSubmit = () => {
    if (!userInput.trim() || submitted) return
    const normalized = (s: string) => s.trim().toUpperCase().replace(/\s+/g, ' ')
    const correct = normalized(userInput) === normalized(answer)
    setIsCorrect(correct)
    setSubmitted(true)
    if (correct) onCorrect()
    else onWrong()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmit()
  }

  const given = challenge.direction === 'encrypt' ? challenge.plaintext : answer
  const solve = challenge.direction === 'encrypt' ? 'Encrypt' : 'Decrypt'

  return (
    <div className="flex flex-col gap-4">
      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
          {ALGO_LABELS[challenge.algorithmId]}
        </span>
        <span className={cn(
          'rounded-md border px-2 py-0.5 font-mono text-xs',
          challenge.difficulty === 'easy'
            ? 'border-crypto-success/30 bg-crypto-success/10 text-crypto-success'
            : challenge.difficulty === 'medium'
            ? 'border-crypto-warning/30 bg-crypto-warning/10 text-crypto-warning'
            : 'border-crypto-danger/30 bg-crypto-danger/10 text-crypto-danger'
        )}>
          {challenge.difficulty.toUpperCase()}
        </span>
        <span className="rounded-md border border-border/60 bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
          {solve}
        </span>
      </div>

      <div className="rounded-xl border border-border/60 bg-card p-4">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Your Task
        </p>
        <p className="text-sm leading-relaxed text-foreground">
          {solve} the following text using the{' '}
          <span className="font-semibold text-primary">{ALGO_LABELS[challenge.algorithmId]}</span> cipher.
        </p>
      </div>

      <div className="rounded-xl border border-border/60 bg-background p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {challenge.direction === 'encrypt' ? 'Plaintext' : 'Ciphertext'}
          </p>
        </div>
        <p className="break-all font-mono text-sm text-foreground">{given}</p>
      </div>

      <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-card px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Key:</span>
        <span className="font-mono text-sm font-bold text-primary">{challenge.key}</span>
      </div>

      {showHint && (
        <div className="rounded-xl border border-crypto-warning/30 bg-crypto-warning/5 px-4 py-3">
          <div className="mb-1 flex items-center gap-2">
            <HelpCircle className="h-3.5 w-3.5 text-crypto-warning" />
            <span className="text-xs font-semibold text-crypto-warning">Hint</span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">{challenge.hint}</p>
        </div>
      )}

      {submitted && !isCorrect && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 px-4 py-3">
          <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">Correct Answer</p>
          <p className="break-all font-mono text-sm text-foreground">{answer}</p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Your Answer
        </label>
        <input
          ref={inputRef}
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={submitted}
          placeholder={`Type your ${solve.toLowerCase()}ed answer here...`}
          className={cn(
            'w-full rounded-xl border px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-all',
            submitted && isCorrect
              ? 'border-crypto-success/50 bg-crypto-success/5 focus:border-crypto-success/50 focus:ring-crypto-success/20'
              : submitted && !isCorrect
              ? 'border-crypto-danger/50 bg-crypto-danger/5 focus:border-crypto-danger/50 focus:ring-crypto-danger/20'
              : 'border-border/60 bg-card focus:border-primary/50 focus:ring-primary/30'
          )}
        />
      </div>

      {submitted && isCorrect && <FeedbackBadge correct={isCorrect} />}

      <div className="flex gap-3">
        {!submitted ? (
          <>
            <button
              onClick={handleSubmit}
              disabled={!userInput.trim()}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <CheckCircle2 className="h-4 w-4" />
              Submit Answer
            </button>
            <button
              onClick={() => setShowHint((v) => !v)}
              className="flex items-center gap-2 rounded-xl border border-crypto-warning/30 bg-crypto-warning/10 px-4 py-3 text-sm text-crypto-warning transition-all hover:bg-crypto-warning/20"
            >
              <HelpCircle className="h-4 w-4" />
              Hint
            </button>
            <button
              onClick={onSkip}
              className="flex items-center gap-2 rounded-xl border border-border/60 bg-card px-4 py-3 text-sm text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </>
        ) : (
          <button
            onClick={onSkip}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
          >
            Next Challenge
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

function SummaryScreen({
  score, correct, wrong, streak, difficulty, onRestart,
}: {
  score: number; correct: number; wrong: number; streak: number; difficulty: Difficulty; onRestart: () => void
}) {
  const total = correct + wrong
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0
  const grade = pct >= 90 ? 'S' : pct >= 75 ? 'A' : pct >= 60 ? 'B' : pct >= 40 ? 'C' : 'F'
  const gradeColor = pct >= 90 ? 'text-primary' : pct >= 75 ? 'text-crypto-success' : pct >= 60 ? 'text-crypto-warning' : 'text-crypto-danger'

  return (
    <div className="flex flex-col items-center gap-6 py-6 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">
        <ShieldCheck className="h-10 w-10 text-primary" />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-foreground">Session Complete</h3>
        <p className="mt-1 text-sm text-muted-foreground">You&apos;ve completed all challenges on this difficulty.</p>
      </div>

      <div className={cn('font-mono text-7xl font-black', gradeColor)}>{grade}</div>

      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        {[
          { label: 'Total Score', value: `${score} pts`, icon: Trophy, color: 'text-crypto-warning' },
          { label: 'Accuracy', value: `${pct}%`, icon: Target, color: 'text-primary' },
          { label: 'Correct', value: correct, icon: CheckCircle2, color: 'text-crypto-success' },
          { label: 'Best Streak', value: streak, icon: Flame, color: 'text-crypto-danger' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-xl border border-border/60 bg-card p-4">
            <Icon className={cn('h-5 w-5', color)} />
            <span className="font-mono text-xl font-bold text-foreground">{value}</span>
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onRestart}
        className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
      >
        <RefreshCw className="h-4 w-4" />
        Play Again
      </button>
    </div>
  )
}


export function ExerciseGame() {
  const [phase, setPhase] = useState<'select' | 'playing' | 'summary'>('select')
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [queue, setQueue] = useState<ExerciseChallenge[]>([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)

  const startGame = useCallback(() => {
    const pool = shuffle(CHALLENGES[difficulty])
    setQueue(pool)
    setCurrent(0)
    setScore(0)
    setStreak(0)
    setBestStreak(0)
    setCorrect(0)
    setWrong(0)
    setPhase('playing')
  }, [difficulty])

  const advance = () => {
    if (current + 1 >= queue.length) {
      setPhase('summary')
    } else {
      setCurrent((c) => c + 1)
    }
  }

  const handleCorrect = () => {
    const pts = DIFFICULTY_CONFIG[difficulty].points
    const bonus = streak >= 4 ? 2 : streak >= 2 ? 1.5 : 1
    setScore((s) => s + Math.round(pts * bonus))
    setStreak((s) => {
      const next = s + 1
      setBestStreak((b) => Math.max(b, next))
      return next
    })
    setCorrect((c) => c + 1)
  }

  const handleWrong = () => {
    setStreak(0)
    setWrong((w) => w + 1)
  }

  const handleSkip = () => {
    setStreak(0)
    advance()
  }

  const restart = () => setPhase('select')

  const challenge = queue[current]
  const answer = challenge ? computeAnswer(challenge) : ''
  const progress = queue.length > 0 ? ((current) / queue.length) * 100 : 0

  if (phase === 'select') {
    return (
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-xl font-bold text-foreground">Cipher Exercise</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Test your cryptography skills - encrypt or decrypt a challenge and earn points.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            { icon: BookOpen, label: 'Learn by doing', desc: 'Work through real cipher examples.' },
            { icon: Target, label: 'Instant feedback', desc: 'See correct answers when you miss.' },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-3">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Choose Difficulty
          </span>
          <DifficultyPicker selected={difficulty} onChange={setDifficulty} />
        </div>

        <div className="rounded-xl border border-border/60 bg-card p-4">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{CHALLENGES[difficulty].length} challenges</span> available on{' '}
            <span className={cn('font-semibold', DIFFICULTY_CONFIG[difficulty].color)}>
              {DIFFICULTY_CONFIG[difficulty].label}
            </span>{' '}
            mode - covering Vigenère, Columnar Transposition, and Rail Fence ciphers.
          </p>
        </div>

        <button
          onClick={startGame}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
        >
          Start Exercise
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    )
  }

  if (phase === 'summary') {
    return (
      <SummaryScreen
        score={score}
        correct={correct}
        wrong={wrong}
        streak={bestStreak}
        difficulty={difficulty}
        onRestart={restart}
      />
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <ScoreBar score={score} streak={streak} total={current} correct={correct} wrong={wrong} />

      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Challenge {current + 1} of {queue.length}
          </span>
          <button
            onClick={restart}
            className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <RefreshCw className="h-3 w-3" />
            End session
          </button>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>


      {challenge && (
        <ChallengeCard
          key={challenge.id}
          challenge={challenge}
          answer={answer}
          onCorrect={handleCorrect}
          onWrong={handleWrong}
          onSkip={handleSkip}
        />
      )}
    </div>
  )
}
