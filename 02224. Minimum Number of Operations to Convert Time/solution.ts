/**
 * Problem: 2224. Minimum Number of Operations to Convert Time
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Computes minimum operations to convert current time to correct time
 *
 * @param current - Initial 24-hour time in "HH:MM" format
 * @param correct - Target 24-hour time in "HH:MM" format
 *
 * @returns Minimum number of increment operations
 */
const convertTime = (current: string, correct: string): number => {
  // Helper to convert "HH:MM" string into total minutes since 00:00
  const toMinutes = (time: string): number =>
    Number(time.slice(0, 2)) * 60 + Number(time.slice(3))

  // Compute remaining minute difference to cover
  let diff: number = toMinutes(correct) - toMinutes(current)
  // Track total operations performed
  let operations: number = 0

  // Greedily apply largest valid minute increments first
  for (const step of [60, 15, 5, 1]) {
    // Add maximum possible operations of current step size
    operations += Math.floor(diff / step)
    // Reduce remaining difference by covered minutes
    diff %= step
  }

  // Return minimum operations required
  return operations
}
