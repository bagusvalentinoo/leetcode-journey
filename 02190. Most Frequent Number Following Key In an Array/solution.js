/**
 * Problem: 2190. Most Frequent Number Following Key In an Array
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the target integer that most frequently immediately follows key
 *
 * @param {number[]} nums - Input integer array
 * @param {number} key - Key value to match before target
 *
 * @returns {number} Target with the maximum count following key
 */
const mostFrequent = (nums, key) => {
  // Frequency table for values in range [1, 1000]
  const counts = new Int32Array(1001)

  // Track highest frequency and corresponding target value
  let maxCount = 0,
    bestTarget = 0

  // Stop at second-to-last index so i + 1 stays within bounds
  const limit = nums.length - 1

  // Scan adjacent pairs for occurrences of key
  for (let i = 0; i < limit; i++) {
    // Skip elements that do not match key
    if (nums[i] !== key) continue

    // Increment frequency of the immediately following target
    const target = nums[i + 1]
    counts[target]++

    // Update best target when a higher frequency is found
    if (counts[target] > maxCount) {
      maxCount = counts[target]
      bestTarget = target
    }
  }

  // Return the target with the maximum count following key
  return bestTarget
}
