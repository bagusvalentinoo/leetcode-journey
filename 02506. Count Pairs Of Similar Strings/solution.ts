/**
 * Problem: 2506. Count Pairs Of Similar Strings
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Counts pairs of strings sharing the exact same set of characters
 *
 * @param words - Array of lowercase English strings
 *
 * @returns Number of similar string pairs
 */
const similarPairs = (words: string[]): number => {
  // Store frequency of each character bitmask seen so far
  const maskCounts: Map<number, number> = new Map()
  // Track total number of similar pairs
  let pairCount: number = 0

  // Process each word in the array
  for (const word of words) {
    // Build a 26-bit mask representing distinct characters in the word
    let charMask: number = 0

    // Set the bit corresponding to each character
    for (let i: number = 0; i < word.length; i++)
      charMask |= 1 << (word.charCodeAt(i) - 97)

    // Retrieve count of previous words with the identical character mask
    const existingCount: number = maskCounts.get(charMask) ?? 0

    // Each matching previous word forms a new valid pair with the current word
    pairCount += existingCount
    // Increment frequency for this character mask
    maskCounts.set(charMask, existingCount + 1)
  }

  // Return total count of similar pairs
  return pairCount
}
