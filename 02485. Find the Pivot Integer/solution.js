/**
 * Problem: 2485. Find the Pivot Integer
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the pivot integer x where sum(1..x) equals sum(x..n)
 *
 * @param {number} n - Positive upper bound integer
 *
 * @returns {number} Pivot integer if it exists, otherwise -1
 */
const pivotInteger = (n) => {
  // Compute total sum of integers from 1 to n
  const totalSum = (n * (n + 1)) / 2

  // Compute integer square root candidate for pivot x
  const pivot = Math.floor(Math.sqrt(totalSum))

  // Return pivot if its square equals totalSum, otherwise -1
  return pivot * pivot === totalSum ? pivot : -1
}
