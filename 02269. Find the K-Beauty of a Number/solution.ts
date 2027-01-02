/**
 * Problem: 2269. Find the K-Beauty of a Number
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Counts substrings of length k in num that divide num
 *
 * @param num - Target integer
 * @param k - Substring length
 *
 * @returns K-beauty of num
 */
const divisorSubstrings = (num: number, k: number): number => {
  // Convert num to string for fixed-length substring slicing
  const numStr: string = String(num)

  // Track count of valid divisor substrings
  let count: number = 0

  // Slide window of size k across numStr
  for (let i: number = 0; i <= numStr.length - k; i++) {
    // Parse current k-length substring as an integer
    const subNum: number = Number(numStr.slice(i, i + k))

    // Increment count when non-zero substring divides num
    if (subNum !== 0 && num % subNum === 0) count++
  }

  // Return total k-beauty count
  return count
}
