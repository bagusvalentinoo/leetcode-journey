/**
 * Problem: 2224. Minimum Number of Operations to Convert Time
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Computes minimum operations to convert current time to correct time
 *
 * @param {string} current - Initial 24-hour time in "HH:MM" format
 * @param {string} correct - Target 24-hour time in "HH:MM" format
 *
 * @returns {number} Minimum number of increment operations
 */
const convertTime = (current, correct) => {
  // Helper to convert "HH:MM" string into total minutes since 00:00
  const toMinutes = (time) =>
    Number(time.slice(0, 2)) * 60 + Number(time.slice(3))

  // Compute remaining minute difference to cover
  let diff = toMinutes(correct) - toMinutes(current)
  // Track total operations performed
  let operations = 0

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
