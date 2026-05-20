import type { AlgorithmId } from './cipher-info'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface ExerciseChallenge {
  id: string
  algorithmId: AlgorithmId
  difficulty: Difficulty
  plaintext: string
  key: string
  direction: 'encrypt' | 'decrypt'
  hint: string
}

const easyVigenere: ExerciseChallenge[] = [
  {
    id: 'v-e-1',
    algorithmId: 'vigenere',
    difficulty: 'easy',
    plaintext: 'HELLO',
    key: 'KEY',
    direction: 'encrypt',
    hint: 'Use the key letters K, E, Y as shifts: K=10, E=4, Y=24.',
  },
  {
    id: 'v-e-2',
    algorithmId: 'vigenere',
    difficulty: 'easy',
    plaintext: 'WORLD',
    key: 'ABC',
    direction: 'encrypt',
    hint: 'A=0, B=1, C=2. Repeat the key until all letters are shifted.',
  },
  {
    id: 'v-e-3',
    algorithmId: 'vigenere',
    difficulty: 'easy',
    plaintext: 'ATTACK',
    key: 'LEMON',
    direction: 'encrypt',
    hint: 'Shift each plaintext letter using the matching key letter.',
  },
  {
    id: 'v-e-4',
    algorithmId: 'vigenere',
    difficulty: 'easy',
    plaintext: 'CRYPTO',
    key: 'APPLE',
    direction: 'decrypt',
    hint: 'To decrypt, subtract the key shift instead of adding it.',
  },
  {
    id: 'v-e-5',
    algorithmId: 'vigenere',
    difficulty: 'easy',
    plaintext: 'SECRET',
    key: 'KEY',
    direction: 'encrypt',
    hint: 'The three-letter key repeats over the whole message.',
  },
]

const easyColumnar: ExerciseChallenge[] = [
  {
    id: 'c-e-1',
    algorithmId: 'columnar',
    difficulty: 'easy',
    plaintext: 'HELLO',
    key: '3',
    direction: 'encrypt',
    hint: 'Use 3 columns. Write the text row by row, pad with X, then read down the columns.',
  },
  {
    id: 'c-e-2',
    algorithmId: 'columnar',
    difficulty: 'easy',
    plaintext: 'ATTACK',
    key: '3',
    direction: 'encrypt',
    hint: 'Use 3 columns. The message makes 2 rows, then you read each column from top to bottom.',
  },
  {
    id: 'c-e-3',
    algorithmId: 'columnar',
    difficulty: 'easy',
    plaintext: 'CRYPTO',
    key: '3',
    direction: 'decrypt',
    hint: 'To decrypt, rebuild the 3-column grid by filling down the columns, then read across the rows.',
  },
  {
    id: 'c-e-4',
    algorithmId: 'columnar',
    difficulty: 'easy',
    plaintext: 'SECURE',
    key: '2',
    direction: 'encrypt',
    hint: 'Use 2 columns. Write across the rows, then read down column 1 and column 2.',
  },
]

const easyOwn: ExerciseChallenge[] = [
  {
    id: 'o-e-1',
    algorithmId: 'own',
    difficulty: 'easy',
    plaintext: 'HELLOWORLD',
    key: '3',
    direction: 'encrypt',
    hint: 'First shift each letter by key + position. Then split into blocks of 3 and reverse each block.',
  },
  {
    id: 'o-e-2',
    algorithmId: 'own',
    difficulty: 'easy',
    plaintext: 'SECURITY',
    key: '4',
    direction: 'encrypt',
    hint: 'Use key 4. Shift letters using 4, 5, 6, 7 and so on. Then reverse blocks of 4.',
  },
  {
    id: 'o-e-3',
    algorithmId: 'own',
    difficulty: 'easy',
    plaintext: 'ATTACKS',
    key: '2',
    direction: 'decrypt',
    hint: 'First reverse each block of 2 again. Then subtract the position-based shifts.',
  },
]

const easyVernam: ExerciseChallenge[] = [
  {
    id: 'vn-e-1',
    algorithmId: 'vernam',
    difficulty: 'easy',
    plaintext: 'ACTIVE',
    key: '21 35 57 49 12 30',
    direction: 'encrypt',
    hint: 'Convert letters to numbers using A=0. Add each random number, then apply mod 26.',
  },
  {
    id: 'vn-e-2',
    algorithmId: 'vernam',
    difficulty: 'easy',
    plaintext: 'HELLO',
    key: '3 7 2 9 4',
    direction: 'encrypt',
    hint: 'Each letter needs one number. Add the number to the letter value, then mod 26.',
  },
  {
    id: 'vn-e-3',
    algorithmId: 'vernam',
    difficulty: 'easy',
    plaintext: 'WORLD',
    key: '8 1 5 12 6',
    direction: 'decrypt',
    hint: 'To decrypt, subtract each key number from the ciphertext letter value.',
  },
]

const mediumVigenere: ExerciseChallenge[] = [
  {
    id: 'v-m-1',
    algorithmId: 'vigenere',
    difficulty: 'medium',
    plaintext: 'THE QUICK BROWN FOX',
    key: 'MAGIC',
    direction: 'encrypt',
    hint: 'The key MAGIC cycles over letters only. Spaces are kept unchanged.',
  },
  {
    id: 'v-m-2',
    algorithmId: 'vigenere',
    difficulty: 'medium',
    plaintext: 'CRYPTOGRAPHY IS FUN',
    key: 'SECURITY',
    direction: 'encrypt',
    hint: 'SECURITY has 8 letters. Repeat it until the whole message is encrypted.',
  },
  {
    id: 'v-m-3',
    algorithmId: 'vigenere',
    difficulty: 'medium',
    plaintext: 'SEND THE MESSAGE NOW',
    key: 'CIPHER',
    direction: 'decrypt',
    hint: 'For decryption, subtract the CIPHER shifts from each ciphertext letter.',
  },
  {
    id: 'v-m-4',
    algorithmId: 'vigenere',
    difficulty: 'medium',
    plaintext: 'DATA MUST BE SECURED',
    key: 'NETWORK',
    direction: 'encrypt',
    hint: 'Only letters are shifted. Spaces stay in the output.',
  },
]

const mediumColumnar: ExerciseChallenge[] = [
  {
    id: 'c-m-1',
    algorithmId: 'columnar',
    difficulty: 'medium',
    plaintext: 'CRYPTO IS STRONG',
    key: '5',
    direction: 'encrypt',
    hint: 'Remove spaces, use 5 columns, pad with X, then read down each column.',
  },
  {
    id: 'c-m-2',
    algorithmId: 'columnar',
    difficulty: 'medium',
    plaintext: 'SECURITY MATTERS',
    key: '4',
    direction: 'decrypt',
    hint: 'Rebuild the 4-column grid by filling down the columns, then read row by row.',
  },
  {
    id: 'c-m-3',
    algorithmId: 'columnar',
    difficulty: 'medium',
    plaintext: 'ATTACK AT MIDNIGHT',
    key: '5 4',
    direction: 'encrypt',
    hint: 'This is double columnar. First use 5 columns, then encrypt the result again using 4 columns.',
  },
]

const mediumOwn: ExerciseChallenge[] = [
  {
    id: 'o-m-1',
    algorithmId: 'own',
    difficulty: 'medium',
    plaintext: 'PROGRAMMING IS COOL',
    key: '4',
    direction: 'encrypt',
    hint: 'Remove spaces first. Shift by key + position, then reverse every block of 4 letters.',
  },
  {
    id: 'o-m-2',
    algorithmId: 'own',
    difficulty: 'medium',
    plaintext: 'SECURITYISIMPORTANT',
    key: '3',
    direction: 'decrypt',
    hint: 'Undo the block reversal first. Then subtract shifts of 3, 4, 5, 6 and so on.',
  },
  {
    id: 'o-m-3',
    algorithmId: 'own',
    difficulty: 'medium',
    plaintext: 'POSITION SHIFT CIPHER',
    key: '5',
    direction: 'encrypt',
    hint: 'Use blocks of 5. Every letter is shifted differently because the position is added to the key.',
  },
]

const mediumVernam: ExerciseChallenge[] = [
  {
    id: 'vn-m-1',
    algorithmId: 'vernam',
    difficulty: 'medium',
    plaintext: 'MESSAGE',
    key: '4 12 9 22 5 17 8',
    direction: 'encrypt',
    hint: 'Each plaintext letter is added to its matching key number, then reduced using mod 26.',
  },
  {
    id: 'vn-m-2',
    algorithmId: 'vernam',
    difficulty: 'medium',
    plaintext: 'NETWORK',
    key: '11 3 19 4 25 6 10',
    direction: 'decrypt',
    hint: 'To decrypt Vernam text, subtract the key number and use mod 26 if the result is negative.',
  },
]

const hardVigenere: ExerciseChallenge[] = [
  {
    id: 'v-h-1',
    algorithmId: 'vigenere',
    difficulty: 'hard',
    plaintext: 'THE VIGENERE CIPHER IS A POLYALPHABETIC SUBSTITUTION',
    key: 'CRYPTOGRAPHY',
    direction: 'encrypt',
    hint: 'Use the long key carefully. The key repeats only over alphabetic characters.',
  },
  {
    id: 'v-h-2',
    algorithmId: 'vigenere',
    difficulty: 'hard',
    plaintext: 'ALL INFORMATION MUST REMAIN CLASSIFIED AT ALL TIMES',
    key: 'SECUREKEY',
    direction: 'decrypt',
    hint: 'Reverse each key shift. Spaces stay unchanged.',
  },
  {
    id: 'v-h-3',
    algorithmId: 'vigenere',
    difficulty: 'hard',
    plaintext: 'ENCRYPTION PROVIDES CONFIDENTIALITY NOT INTEGRITY',
    key: 'ALGORITHM',
    direction: 'encrypt',
    hint: 'Work letter by letter and repeat the ALGORITHM key when needed.',
  },
]

const hardColumnar: ExerciseChallenge[] = [
  {
    id: 'c-h-1',
    algorithmId: 'columnar',
    difficulty: 'hard',
    plaintext: 'THE ENEMY WILL ATTACK AT DAWN FROM THE EASTERN FLANK',
    key: '8',
    direction: 'encrypt',
    hint: 'Remove spaces, use 8 columns, pad with X, then read each column downward.',
  },
  {
    id: 'c-h-2',
    algorithmId: 'columnar',
    difficulty: 'hard',
    plaintext: 'INFORMATION SECURITY PRINCIPLES INCLUDE CONFIDENTIALITY',
    key: '6 4',
    direction: 'decrypt',
    hint: 'This is double columnar. Decrypt by reversing the order: first undo 4 columns, then undo 6 columns.',
  },
]

const hardOwn: ExerciseChallenge[] = [
  {
    id: 'o-h-1',
    algorithmId: 'own',
    difficulty: 'hard',
    plaintext: 'THEQUICKBROWNFOXJUMPSOVERTHELAZYDOG',
    key: '5',
    direction: 'encrypt',
    hint: 'Shift each letter using 5 + its position. Then reverse every block of 5 letters.',
  },
  {
    id: 'o-h-2',
    algorithmId: 'own',
    difficulty: 'hard',
    plaintext: 'CLASSIFICATIONOFTHEDATAISHIGHLYIMPORTANTFORSECURITY',
    key: '4',
    direction: 'decrypt',
    hint: 'Reverse every block of 4 first. Then subtract the changing shifts based on position.',
  },
]

const hardVernam: ExerciseChallenge[] = [
  {
    id: 'vn-h-1',
    algorithmId: 'vernam',
    difficulty: 'hard',
    plaintext: 'CONFIDENTIAL',
    key: '9 21 4 17 33 5 28 12 7 44 19 6',
    direction: 'encrypt',
    hint: 'Numbers larger than 25 are allowed. Add the number, then apply mod 26.',
  },
  {
    id: 'vn-h-2',
    algorithmId: 'vernam',
    difficulty: 'hard',
    plaintext: 'CRYPTOGRAPHY',
    key: '14 3 27 8 31 12 2 19 40 5 16 9',
    direction: 'decrypt',
    hint: 'For decryption, subtract each number from the ciphertext letter and wrap around using mod 26.',
  },
]

export const CHALLENGES: Record<Difficulty, ExerciseChallenge[]> = {
  easy: [...easyVigenere, ...easyColumnar, ...easyVernam, ...easyOwn],
  medium: [...mediumVigenere, ...mediumColumnar, ...mediumVernam, ...mediumOwn],
  hard: [...hardVigenere, ...hardColumnar, ...hardVernam, ...hardOwn],
}

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { label: string; description: string; color: string; points: number }
> = {
  easy: {
    label: 'Easy',
    description: 'Short words, simple keys',
    color: 'text-crypto-success',
    points: 10,
  },
  medium: {
    label: 'Medium',
    description: 'Full phrases, longer keys',
    color: 'text-crypto-warning',
    points: 25,
  },
  hard: {
    label: 'Hard',
    description: 'Long sentences, complex keys',
    color: 'text-crypto-danger',
    points: 50,
  },
}