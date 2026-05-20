'use client'

import { useState, useCallback } from 'react'
import { Lock, Unlock, RotateCcw, Wrench, Gamepad2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ALGORITHMS, type AlgorithmId } from '@/lib/cipher-info'
import {
  vigenereEncrypt,
  vigenereDecrypt,
  columnarEncrypt,
  columnarDecrypt,
  vernamEncrypt,
  vernamDecrypt,
  ownCipherEncrypt,
  ownCipherDecrypt,
  encryptFileBytes,
  decryptFileBytes,
} from '@/lib/ciphers'
import { AlgorithmSelector } from './algorithm-selector'
import { InputModeSelector, type InputMode } from './input-mode-selector'
import { AlgorithmInfoPanel } from './algorithm-info-panel'
import { FileDropzone } from './file-dropzone'
import { OutputPanel } from './output-panel'
import { ExerciseGame } from './exercise-game'

type Tab = 'tool' | 'exercise'

export function CipherWorkspace() {
  const [tab, setTab] = useState<Tab>('tool')
  const [algorithmId, setAlgorithmId] = useState<AlgorithmId>('vigenere')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [inputMode, setInputMode] = useState<InputMode>('text')
  const [textInput, setTextInput] = useState('')
  const [fileInput, setFileInput] = useState<File | null>(null)
  const [key, setKey] = useState('')
  const [output, setOutput] = useState('')
  const [outputFile, setOutputFile] = useState<{ name: string; bytes: Uint8Array } | null>(null)
  const [isError, setIsError] = useState(false)

  const algo = ALGORITHMS.find((a) => a.id === algorithmId)!

  const clearOutput = () => {
    setOutput('')
    setOutputFile(null)
    setIsError(false)
  }

  const handleAlgorithmChange = (id: AlgorithmId) => {
    setAlgorithmId(id)
    clearOutput()

    const newAlgo = ALGORITHMS.find((a) => a.id === id)!

    if (!newAlgo.supportsFiles && inputMode === 'file') {
      setInputMode('text')
      setFileInput(null)
    }
  }

  const handleInputModeChange = (newMode: InputMode) => {
    clearOutput()
    setInputMode(newMode)
  }

  const handleModeChange = (newMode: 'encrypt' | 'decrypt') => {
    clearOutput()
    setMode(newMode)
  }

  const handleRun = useCallback(async () => {
    setOutput('')
    setOutputFile(null)
    setIsError(false)

    try {
      if (inputMode === 'file') {
        if (!algo.supportsFiles) {
          throw new Error('File encryption is only available for the Vernam/File Encryption option.')
        }

        if (!fileInput) {
          throw new Error('Please select a file to process.')
        }

        if (!key.trim()) {
          throw new Error('A key is required.')
        }

        const bytes = new Uint8Array(await fileInput.arrayBuffer())

        const resultBytes =
          mode === 'encrypt'
            ? await encryptFileBytes(bytes, key)
            : await decryptFileBytes(bytes, key)

        const outputName =
          mode === 'encrypt'
            ? `${fileInput.name}.enc`
            : fileInput.name.endsWith('.enc')
              ? fileInput.name.slice(0, -4)
              : `${fileInput.name}.dec`

        setOutputFile({
          name: outputName,
          bytes: resultBytes,
        })


        return
      }

      if (!textInput.trim()) {
        throw new Error('Please enter some text to process.')
      }

      const k = key.trim()
      let result = ''

      if (algorithmId === 'vigenere') {
        result = mode === 'encrypt'
          ? vigenereEncrypt(textInput, k)
          : vigenereDecrypt(textInput, k)
      } else if (algorithmId === 'columnar') {
        result = mode === 'encrypt'
          ? columnarEncrypt(textInput, k)
          : columnarDecrypt(textInput, k)
      } else if (algorithmId === 'vernam') {
        result = mode === 'encrypt'
          ? vernamEncrypt(textInput, k)
          : vernamDecrypt(textInput, k)
      } else if (algorithmId === 'own') {
        result = mode === 'encrypt'
          ? ownCipherEncrypt(textInput, k)
          : ownCipherDecrypt(textInput, k)
      }

      setOutput(result)
    } catch (err) {
      setOutput(err instanceof Error ? err.message : 'An unexpected error occurred.')
      setOutputFile(null)
      setIsError(true)
    }
  }, [algo.supportsFiles, algorithmId, mode, inputMode, textInput, fileInput, key])

  const handleReset = () => {
    setTextInput('')
    setFileInput(null)
    setKey('')
    setOutput('')
    setOutputFile(null)
    setIsError(false)
  }

  const swapMode = () => {
    const previousOutput = output

    setMode((m) => (m === 'encrypt' ? 'decrypt' : 'encrypt'))

    if (previousOutput && !outputFile && !isError) {
      setTextInput(previousOutput)
      setOutput('')
    }

    setOutputFile(null)
    setIsError(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex shrink-0 overflow-hidden rounded-xl border border-border/60">
          <button
            onClick={() => setTab('tool')}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-xs font-semibold transition-all',
              tab === 'tool'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:text-foreground'
            )}
          >
            <Wrench className="h-3.5 w-3.5" />
            Cipher Tool
          </button>

          <button
            onClick={() => setTab('exercise')}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 text-xs font-semibold transition-all',
              tab === 'exercise'
                ? 'bg-primary text-primary-foreground'
                : 'bg-card text-muted-foreground hover:text-foreground'
            )}
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            Exercise
          </button>
        </div>
      </div>

      {tab === 'exercise' && <ExerciseGame />}

      {tab === 'tool' && (
        <>
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              1. Choose Algorithm
            </span>
            <AlgorithmSelector selected={algorithmId} onChange={handleAlgorithmChange} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-5 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  2. Input
                </span>

                <div className="flex items-center gap-3">
                  <InputModeSelector
                    mode={inputMode}
                    onChange={handleInputModeChange}
                    fileDisabled={!algo.supportsFiles}
                  />

                  <div className="flex overflow-hidden rounded-lg border border-border/60">
                    <button
                      onClick={() => handleModeChange('encrypt')}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-all',
                        mode === 'encrypt'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Encrypt
                    </button>

                    <button
                      onClick={() => handleModeChange('decrypt')}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-all',
                        mode === 'decrypt'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-card text-muted-foreground hover:text-foreground'
                      )}
                    >
                      <Unlock className="h-3.5 w-3.5" />
                      Decrypt
                    </button>
                  </div>
                </div>
              </div>

              {inputMode === 'text' ? (
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={
                    mode === 'encrypt'
                      ? 'Enter the message you want to encrypt...'
                      : 'Paste the ciphertext here to decrypt...'
                  }
                  rows={7}
                  className="w-full resize-none rounded-xl border border-border/60 bg-card p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              ) : (
                <FileDropzone file={fileInput} onFile={setFileInput} />
              )}

              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  3. {algo.keyLabel}
                </label>

                <input
                  type={algo.keyType}
                  min={algo.keyMin}
                  max={algo.keyMax}
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder={algo.keyPlaceholder}
                  className="w-full rounded-xl border border-border/60 bg-card px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleRun}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
                >
                  {mode === 'encrypt' ? (
                    <>
                      <Lock className="h-4 w-4" />
                      Encrypt
                    </>
                  ) : (
                    <>
                      <Unlock className="h-4 w-4" />
                      Decrypt
                    </>
                  )}
                </button>

                <button
                  onClick={swapMode}
                  title="Swap mode and move output to input"
                  className="flex items-center gap-2 rounded-xl border border-border/60 bg-card px-4 py-3.5 text-sm text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground"
                >
                  <RotateCcw className="h-4 w-4" />
                  Swap
                </button>

                <button
                  onClick={handleReset}
                  className="rounded-xl border border-border/60 bg-card px-4 py-3.5 text-sm text-muted-foreground transition-all hover:border-destructive/30 hover:text-destructive"
                >
                  Clear
                </button>
              </div>

              <OutputPanel
                output={output}
                outputFile={outputFile}
                mode={mode}
                isError={isError}
              />
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Algorithm Details
              </span>

              <AlgorithmInfoPanel info={algo} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}