function cleanLetters(text: string): string {
  return text.toUpperCase().replace(/[^A-Z]/g, '')
}

function parseNumberKey(key: string): number[] {
  if (!key || key.trim() === '') {
    throw new Error('A numeric key is required.')
  }

  const nums = key.trim().split(/\s+/).map(Number)

  if (nums.some(Number.isNaN)) {
    throw new Error('Key must contain space-separated numbers.')
  }

  return nums
}

function parseColumnKey(key: string): number[] {
  if (!key || key.trim() === '') {
    throw new Error('A column key is required.')
  }

  const nums = key
    .trim()
    .split(/[,\s]+/)
    .map(Number)

  if (nums.some(Number.isNaN)) {
    throw new Error('Column key must contain numbers.')
  }

  if (nums.some((n) => n < 2 || !Number.isInteger(n))) {
    throw new Error('Each column size must be a whole number greater than 1.')
  }

  return nums
}


function parseOwnCipherKey(key: string): number {
  if (!key || key.trim() === '') {
    throw new Error('A numeric key is required for the Muhle Hybrid Shift Cipher.')
  }

  const n = Number(key)

  if (!Number.isInteger(n) || n < 2 || n > 25) {
    throw new Error('Own cipher key must be a whole number between 2 and 25.')
  }

  return n
}

function reverseBlocks(text: string, blockSize: number): string {
  let result = ''

  for (let i = 0; i < text.length; i += blockSize) {
    result += text.slice(i, i + blockSize).split('').reverse().join('')
  }

  return result
}

export function ownCipherEncrypt(text: string, key: string): string {
  const n = parseOwnCipherKey(key)
  const cleanText = text.toUpperCase().replace(/[^A-Z]/g, '')

  if (cleanText.length === 0) {
    throw new Error('Text must contain at least one letter.')
  }

  let shifted = ''

  for (let i = 0; i < cleanText.length; i++) {
    const p = cleanText.charCodeAt(i) - 65
    const shift = (n + i) % 26
    const c = (p + shift) % 26

    shifted += String.fromCharCode(c + 65)
  }

  return reverseBlocks(shifted, n)
}

export function ownCipherDecrypt(text: string, key: string): string {
  const n = parseOwnCipherKey(key)
  const cleanText = text.toUpperCase().replace(/[^A-Z]/g, '')

  if (cleanText.length === 0) {
    throw new Error('Text must contain at least one letter.')
  }

  const unblocked = reverseBlocks(cleanText, n)

  let result = ''

  for (let i = 0; i < unblocked.length; i++) {
    const c = unblocked.charCodeAt(i) - 65
    const shift = (n + i) % 26
    const p = (c - shift + 26) % 26

    result += String.fromCharCode(p + 65)
  }

  return result
}

export function vigenereEncrypt(text: string, key: string): string {
  if (!key || key.trim() === '') {
    throw new Error('A key is required for Vigenère cipher.')
  }

  const k = cleanLetters(key)

  if (k.length === 0) {
    throw new Error('Key must contain at least one letter.')
  }

  let result = ''
  let ki = 0

  for (const ch of text) {
    const code = ch.charCodeAt(0)

    if (code >= 65 && code <= 90) {
      const p = code - 65
      const shift = k.charCodeAt(ki % k.length) - 65
      result += String.fromCharCode(((p + shift) % 26) + 65)
      ki++
    } else if (code >= 97 && code <= 122) {
      const p = code - 97
      const shift = k.charCodeAt(ki % k.length) - 65
      result += String.fromCharCode(((p + shift) % 26) + 97)
      ki++
    } else {
      result += ch
    }
  }

  return result
}

export function vigenereDecrypt(text: string, key: string): string {
  if (!key || key.trim() === '') {
    throw new Error('A key is required for Vigenère cipher.')
  }

  const k = cleanLetters(key)

  if (k.length === 0) {
    throw new Error('Key must contain at least one letter.')
  }

  let result = ''
  let ki = 0

  for (const ch of text) {
    const code = ch.charCodeAt(0)

    if (code >= 65 && code <= 90) {
      const c = code - 65
      const shift = k.charCodeAt(ki % k.length) - 65
      result += String.fromCharCode(((c - shift + 26) % 26) + 65)
      ki++
    } else if (code >= 97 && code <= 122) {
      const c = code - 97
      const shift = k.charCodeAt(ki % k.length) - 65
      result += String.fromCharCode(((c - shift + 26) % 26) + 97)
      ki++
    } else {
      result += ch
    }
  }

  return result
}


function singleColumnarEncrypt(text: string, columns: number): string {
  if (columns < 2 || !Number.isInteger(columns)) {
    throw new Error('Column size must be a whole number greater than 1.')
  }

  const cleanText = cleanLetters(text)

  if (cleanText.length === 0) {
    throw new Error('Text must contain at least one letter.')
  }

  const rows = Math.ceil(cleanText.length / columns)
  const padded = cleanText.padEnd(rows * columns, 'X')

  const grid: string[][] = []

  for (let r = 0; r < rows; r++) {
    grid.push(padded.slice(r * columns, r * columns + columns).split(''))
  }

  let result = ''

  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      result += grid[r][c]
    }
  }

  return result
}

function singleColumnarDecrypt(text: string, columns: number): string {
  if (columns < 2 || !Number.isInteger(columns)) {
    throw new Error('Column size must be a whole number greater than 1.')
  }

  const cleanText = cleanLetters(text)

  if (cleanText.length === 0) {
    throw new Error('Text must contain at least one letter.')
  }

  const rows = Math.ceil(cleanText.length / columns)
  const grid: string[][] = Array.from({ length: rows }, () =>
    Array(columns).fill('')
  )

  let idx = 0

  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < rows; r++) {
      grid[r][c] = cleanText[idx++] ?? ''
    }
  }

  let result = ''

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      result += grid[r][c]
    }
  }

  return result.replace(/X+$/, '')
}

export function columnarEncrypt(text: string, key: string): string {
  const columns = parseColumnKey(key)

  let result = text

  for (const col of columns) {
    result = singleColumnarEncrypt(result, col)
  }

  return result
}

export function columnarDecrypt(text: string, key: string): string {
  const columns = parseColumnKey(key)

  let result = text

  for (const col of [...columns].reverse()) {
    result = singleColumnarDecrypt(result, col)
  }

  return result
}

export function vernamEncrypt(text: string, key: string): string {
  const nums = parseNumberKey(key)
  const cleanText = cleanLetters(text)

  if (cleanText.length === 0) {
    throw new Error('Text must contain at least one letter.')
  }

  if (nums.length < cleanText.length) {
    throw new Error('Vernam key must have at least one number for each letter.')
  }

  let result = ''

  for (let i = 0; i < cleanText.length; i++) {
    const p = cleanText.charCodeAt(i) - 65
    const c = (p + nums[i]) % 26
    result += String.fromCharCode(c + 65)
  }

  return result
}

export function vernamDecrypt(text: string, key: string): string {
  const nums = parseNumberKey(key)
  const cleanText = cleanLetters(text)

  if (cleanText.length === 0) {
    throw new Error('Text must contain at least one letter.')
  }

  if (nums.length < cleanText.length) {
    throw new Error('Vernam key must have at least one number for each letter.')
  }

  let result = ''

  for (let i = 0; i < cleanText.length; i++) {
    const c = cleanText.charCodeAt(i) - 65
    const p = (c - (nums[i] % 26) + 26) % 26
    result += String.fromCharCode(p + 65)
  }

  return result
}

export function railFenceEncrypt(text: string, rails: number): string {
  if (rails < 2 || !Number.isInteger(rails)) {
    throw new Error('Rail Fence cipher requires at least 2 rails.')
  }

  if (rails >= text.length) {
    return text
  }

  const fence: string[][] = Array.from({ length: rails }, () => [])
  let rail = 0
  let direction = 1

  for (const ch of text) {
    fence[rail].push(ch)

    if (rail === 0) {
      direction = 1
    } else if (rail === rails - 1) {
      direction = -1
    }

    rail += direction
  }

  return fence.map((r) => r.join('')).join('')
}

export function railFenceDecrypt(text: string, rails: number): string {
  if (rails < 2 || !Number.isInteger(rails)) {
    throw new Error('Rail Fence cipher requires at least 2 rails.')
  }

  if (rails >= text.length) {
    return text
  }

  const n = text.length
  const pattern: number[] = []

  let rail = 0
  let direction = 1

  for (let i = 0; i < n; i++) {
    pattern.push(rail)

    if (rail === 0) {
      direction = 1
    } else if (rail === rails - 1) {
      direction = -1
    }

    rail += direction
  }

  const counts: number[] = Array(rails).fill(0)

  for (const r of pattern) {
    counts[r]++
  }

  const fence: string[] = []
  let pos = 0

  for (let r = 0; r < rails; r++) {
    fence.push(text.slice(pos, pos + counts[r]))
    pos += counts[r]
  }

  const indices: number[] = Array(rails).fill(0)
  let result = ''

  for (const r of pattern) {
    result += fence[r][indices[r]++]
  }

  return result
}



const FILE_MAGIC = 'CIPHERLAB_FILE_V1'
const encoder = new TextEncoder()
const decoder = new TextDecoder()

function xorBytes(bytes: Uint8Array, key: string): Uint8Array {
  const keyBytes = encoder.encode(key)

  if (keyBytes.length === 0) {
    throw new Error('Key must not be empty.')
  }

  return bytes.map((b, i) => b ^ keyBytes[i % keyBytes.length])
}

async function sha256Hex(value: string): Promise<string> {
  const data = encoder.encode(value)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))

  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

function joinBytes(...parts: Uint8Array[]): Uint8Array {
  const totalLength = parts.reduce((sum, part) => sum + part.length, 0)
  const result = new Uint8Array(totalLength)

  let offset = 0

  for (const part of parts) {
    result.set(part, offset)
    offset += part.length
  }

  return result
}

function numberToFourBytes(value: number): Uint8Array {
  const bytes = new Uint8Array(4)
  const view = new DataView(bytes.buffer)

  view.setUint32(0, value, false)

  return bytes
}

function fourBytesToNumber(bytes: Uint8Array): number {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)

  return view.getUint32(0, false)
}

export async function encryptFileBytes(bytes: Uint8Array, key: string): Promise<Uint8Array> {
  if (!key || key.trim() === '') {
    throw new Error('A key is required for file encryption.')
  }

  const cleanKey = key.trim()
  const keyHash = await sha256Hex(cleanKey)

  const header = {
    magic: FILE_MAGIC,
    keyHash,
    originalSize: bytes.length,
  }

  const headerBytes = encoder.encode(JSON.stringify(header))
  const headerLengthBytes = numberToFourBytes(headerBytes.length)
  const encryptedPayload = xorBytes(bytes, cleanKey)

  return joinBytes(headerLengthBytes, headerBytes, encryptedPayload)
}

export async function decryptFileBytes(bytes: Uint8Array, key: string): Promise<Uint8Array> {
  if (!key || key.trim() === '') {
    throw new Error('A key is required for file decryption.')
  }

  if (bytes.length < 4) {
    throw new Error('Invalid encrypted file. This file was not created by this app.')
  }

  const headerLength = fourBytesToNumber(bytes.slice(0, 4))

  if (headerLength <= 0 || bytes.length < 4 + headerLength) {
    throw new Error('Invalid encrypted file. This file was not created by this app.')
  }

  let header: {
    magic?: string
    keyHash?: string
    originalSize?: number
  }

  try {
    const headerText = decoder.decode(bytes.slice(4, 4 + headerLength))
    header = JSON.parse(headerText)
  } catch {
    throw new Error('Invalid encrypted file. This file was not created by this app.')
  }

  if (header.magic !== FILE_MAGIC) {
    throw new Error('Invalid encrypted file. Please upload a file encrypted by this app.')
  }

  const cleanKey = key.trim()
  const enteredKeyHash = await sha256Hex(cleanKey)

  if (enteredKeyHash !== header.keyHash) {
    throw new Error('Wrong key. File decryption failed because the key does not match the encryption key.')
  }

  const encryptedPayload = bytes.slice(4 + headerLength)
  const decryptedPayload = xorBytes(encryptedPayload, cleanKey)

  if (
    typeof header.originalSize === 'number' &&
    decryptedPayload.length !== header.originalSize
  ) {
    throw new Error('The encrypted file appears to be damaged or incomplete.')
  }

  return decryptedPayload
}
