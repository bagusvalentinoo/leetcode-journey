/**
 * Problem: 2413. Smallest Even Multiple
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the smallest positive multiple of both n and 2
 *
 * @param {number} n - Positive integer
 *
 * @returns {number} Smallest even multiple
 */
const smallestEvenMultiple = (n) => (n % 2 === 0 ? n : n * 2)
