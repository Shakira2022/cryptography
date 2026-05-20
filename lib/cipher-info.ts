export type AlgorithmId = 'vigenere' | 'columnar' | 'vernam' | 'own'

export interface AlgorithmInfo {
  id: AlgorithmId
  name: string
  tag: string
  description: string
  howItWorks: string[]
  keyLabel: string
  keyPlaceholder: string
  keyType: 'text' | 'number'
  keyMin?: number
  keyMax?: number
  supportsFiles: boolean
}

export const ALGORITHMS: AlgorithmInfo[] = [
  {
    id: 'vigenere',
    name: 'Vigenère Cipher',
    tag: 'Substitution',
    description:
      'A polyalphabetic substitution cipher that shifts each letter by the corresponding letter in a repeating keyword. Non-alphabetic characters pass through unchanged.',
    howItWorks: [
      'Each letter in the plaintext is shifted by the value of the corresponding key letter (A=0, B=1, …, Z=25).',
      'The key repeats cyclically for long messages.',
      'Non-letter characters (spaces, punctuation, digits) are left unmodified.',
      'Decryption reverses the shift using the same key.',
    ],
    keyLabel: 'Keyword',
    keyPlaceholder: 'e.g. SECRET',
    keyType: 'text',
    supportsFiles: false,
  },
  {
    id: 'columnar',
    name: 'Columnar Transposition',
    tag: 'Transposition',
    description:
      'Writes the plaintext row-by-row into a grid, then reads columns in the alphabetical order of the keyword letters.',
    howItWorks: [
      'Plaintext is written left-to-right across rows of a grid with width = key length.',
      'Columns are re-ordered based on the alphabetical rank of each key letter.',
      'Ciphertext is produced by reading each column top-to-bottom in that order.',
      'Underscore (_) characters pad the last row if needed; they are stripped on decryption.',
    ],
    keyLabel: 'Keyword',
    keyPlaceholder: 'e.g. CIPHER',
    keyType: 'text',
    supportsFiles: false,
  },
  {
    id: 'vernam',
    name: 'Vernam Cipher',
    tag: 'One-Time Pad (XOR)',
    description:
      'XOR-based cipher where every byte of the plaintext is combined with the corresponding key byte. The ciphertext is displayed as space-separated hexadecimal values.',
    howItWorks: [
      'Each byte of the plaintext is XOR-ed with the corresponding byte of the key.',
      'The key repeats cyclically if shorter than the plaintext.',
      'Output is displayed as hex bytes for safe transmission.',
      'Since XOR is its own inverse, encryption and decryption use identical operations.',
    ],
    keyLabel: 'Secret Key',
    keyPlaceholder: 'Any characters, e.g. MyKey123',
    keyType: 'text',
    supportsFiles: true,
  },
  
  {
    id: 'own',
    name: 'Position Shift Cipher',
    tag: 'Custom Cipher',
    description:
      'A custom cipher that combines a position-based letter shift with block reversal. Each letter is shifted using the key plus its position, then the shifted text is reversed in blocks.',
    keyLabel: 'Shift / Block Key',
    keyType: 'number',
    keyMin: 2,
    keyMax: 25,
    keyPlaceholder: 'Enter a number from 2 to 25',
    supportsFiles: false,
    howItWorks: [
      'The message is converted to uppercase letters and spaces are removed.',
      'Each letter is shifted using the numeric key plus the letter position.',
      'The shifted text is divided into blocks using the key as the block size.',
      'Each block is reversed to form the final ciphertext.',
      'Decryption reverses each block again, then subtracts the same position-based shifts.',
    ],
  },
]
