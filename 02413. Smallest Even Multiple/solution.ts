/**
 * Problem: 2413. Smallest Even Multiple
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the smallest positive multiple of both n and 2
 *
 * @param n - Positive integer
 *
 * @returns Smallest even multiple
 */
const smallestEvenMultiple = (n: number): number => (n % 2 === 0 ? n : n * 2)
