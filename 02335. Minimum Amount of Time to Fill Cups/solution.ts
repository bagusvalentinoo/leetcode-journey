/**
 * Problem: 2335. Minimum Amount of Time to Fill Cups
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Calculate minimum seconds to fill all cups
 *
 * @param amount - Cup counts for cold, warm, and hot water
 *
 * @returns Minimum seconds needed to fill all cups
 */
const fillCups = (amount: number[]): number => {
  // Find maximum count among the three cup types
  const maxCups: number = Math.max(...amount)
  // Compute total number of cups across all types
  const totalCups: number = amount[0] + amount[1] + amount[2]

  // Return max of largest single type or ceiling of half total cups
  return Math.max(maxCups, Math.ceil(totalCups / 2))
}
