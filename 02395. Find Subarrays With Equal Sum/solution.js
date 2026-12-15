/**
 * Problem: 2395. Find Subarrays With Equal Sum
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Check if any two length-2 subarrays have the same sum
 *
 * @param {number[]} nums - Input integer array
 *
 * @returns {boolean} True if two length-2 subarrays share an equal sum
 */
const findSubarrays = (nums) => {
  // Track sums of length-2 subarrays seen so far
  const seenSums = new Set()

  // Iterate through all possible starting indices of length-2 subarrays
  for (let i = 0; i < nums.length - 1; i++) {
    // Compute sum of the current length-2 subarray
    const currentSum = nums[i] + nums[i + 1]

    // Return true immediately if this sum was already encountered
    if (seenSums.has(currentSum)) return true

    // Record the current subarray sum
    seenSums.add(currentSum)
  }

  // No duplicate length-2 subarray sums found
  return false
}
