/**
 * Problem: 2269. Find the K-Beauty of a Number
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Counts substrings of length k in num that divide num
 *
 * @param {number} num - Target integer
 * @param {number} k - Substring length
 *
 * @returns {number} K-beauty of num
 */
const divisorSubstrings = (num, k) => {
  // Convert num to string for fixed-length substring slicing
  const numStr = String(num)

  // Track count of valid divisor substrings
  let count = 0

  // Slide window of size k across numStr
  for (let i = 0; i <= numStr.length - k; i++) {
    // Parse current k-length substring as an integer
    const subNum = Number(numStr.slice(i, i + k))

    // Increment count when non-zero substring divides num
    if (subNum !== 0 && num % subNum === 0) count++
  }

  // Return total k-beauty count
  return count
}
