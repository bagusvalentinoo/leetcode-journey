/**
 * Problem: 2347. Best Poker Hand
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Determines the best poker hand possible from five cards
 *
 * @param ranks - Card ranks from 1 to 13
 * @param suits - Card suits from 'a' to 'd'
 *
 * @returns Best poker hand name
 */
const bestHand = (ranks: number[], suits: string[]): string => {
  // Assume all cards have the same suit initially
  let isFlush: boolean = true

  // Compare each remaining suit against the first card's suit
  for (let i: number = 1; i < suits.length; i++) {
    // Mark as not a flush and exit early on suit mismatch
    if (suits[i] !== suits[0]) {
      isFlush = false
      break
    }
  }

  // Return Flush if all five cards share the same suit
  if (isFlush) return 'Flush'

  // Initialize frequency array for ranks 1 through 13
  const rankCounts: Int32Array = new Int32Array(14)
  // Track the highest frequency of any rank
  let maxCount: number = 0

  // Iterate through each card rank to count occurrences
  for (let i: number = 0; i < ranks.length; i++) {
    // Increment and retrieve frequency of the current rank
    const count: number = ++rankCounts[ranks[i]]

    // Update maximum rank frequency if current count is higher
    if (count > maxCount) maxCount = count
  }

  // Return Three of a Kind if any rank appears at least three times
  if (maxCount >= 3) return 'Three of a Kind'
  // Return Pair if the highest rank frequency is two
  if (maxCount === 2) return 'Pair'

  // Default to High Card when no better hand is formed
  return 'High Card'
}
