/**
 * Problem: 2475. Number of Unequal Triplets in Array
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count triplets containing three distinct values
 *
 * @param {number[]} nums - Input array of positive integers
 *
 * @returns {number} Number of unequal triplets
 */
const unequalTriplets = (nums) => {
  // Count occurrences of each distinct value
  const freq = new Map()
  const n = nums.length
  let count = 0

  // Populate the frequency map
  for (const num of nums) {
    freq.set(num, (freq.get(num) || 0) + 1)
  }

  // Track elements in frequency groups before the current group
  let left = 0

  // Count triplets with each distinct value as the middle group
  for (const f of freq.values()) {
    // Count elements in groups after the current group
    const right = n - left - f

    // Combine one element from each distinct group
    count += left * f * right

    // Include the current group in subsequent left-side groups
    left += f
  }

  // Return the number of valid triplets
  return count
}
