/**
 * Problem: 672. Bulb Switcher II
 *
 * Difficulty: Medium
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count distinct bulb statuses after a fixed number of button presses
 *
 * @param {number} n - Number of bulbs
 * @param {number} presses - Total button presses
 *
 * @returns {number} Number of distinct possible bulb statuses
 */
const flipLights = (n, presses) => {
  // Zero presses leave all bulbs in their initial on state
  if (presses === 0) return 1

  // Single bulb can only be on or off after at least one press
  if (n === 1) return 2

  // Two bulbs yield 3 states for 1 press and all 4 states for 2 or more presses
  if (n === 2) return presses === 1 ? 3 : 4

  // Three or more bulbs are uniquely determined by the first 3 bulbs
  if (presses === 1) return 4
  if (presses === 2) return 7

  // Three or more presses can reach all 8 combinations of the first 3 bulbs
  return 8
}
