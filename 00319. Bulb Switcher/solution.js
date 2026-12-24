/**
 * Problem: 319. Bulb Switcher
 *
 * Difficulty: Medium
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count bulbs remaining on after n toggle rounds (perfect squares <= n)
 *
 * @param {number} n - Total number of bulbs and rounds
 *
 * @returns {number} Number of bulbs left on
 */
const bulbSwitch = (n) =>
  // Only perfect squares have an odd number of divisors and stay on
  Math.floor(Math.sqrt(n))
