/**
 * Problem: 2490. Circular Sentence
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Checks whether the given sentence is circular
 *
 * @param sentence - Space-separated words without leading or trailing spaces
 *
 * @returns True if circular, false otherwise
 */
const isCircularSentence = (sentence: string): boolean => {
  // Store sentence length for boundary checks
  const n: number = sentence.length

  // Check if first and last characters match
  if (sentence[0] !== sentence[n - 1]) return false

  // Verify adjacent characters around each space match
  for (let i: number = 1; i < n - 1; i++) {
    // Compare last character of previous word with first character of next word
    if (sentence[i] === ' ' && sentence[i - 1] !== sentence[i + 1]) return false
  }

  // All word boundaries and wrap-around match
  return true
}
