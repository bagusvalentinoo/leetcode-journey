/**
 * Problem: 2485. Find the Pivot Integer
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the pivot integer x where sum(1..x) equals sum(x..n)
 *
 * @param n - Positive upper bound integer
 *
 * @returns Pivot integer if it exists, otherwise -1
 */
const pivotInteger = (n: number): number => {
  // Compute total sum of integers from 1 to n
  const totalSum: number = (n * (n + 1)) / 2

  // Compute integer square root candidate for pivot x
  const pivot: number = Math.floor(Math.sqrt(totalSum))

  // Return pivot if its square equals totalSum, otherwise -1
  return pivot * pivot === totalSum ? pivot : -1
}
