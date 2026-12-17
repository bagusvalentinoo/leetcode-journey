/**
 * Problem: 2465. Number of Distinct Averages
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count distinct averages formed by repeatedly pairing min and max elements
 *
 * @param {number[]} nums - Input array of integers of even length
 *
 * @returns {number} Number of distinct averages
 */
const distinctAverages = (nums) => {
  // Sort array in ascending order to pair smallest and largest elements
  nums.sort((a, b) => a - b)

  // Store unique pair sums (equivalent to unique averages without division)
  const sums = new Set()

  // Initialize two pointers at both ends of the sorted array
  let left = 0,
    right = nums.length - 1

  // Pair minimum and maximum elements until pointers meet
  while (left < right) sums.add(nums[left++] + nums[right--])

  // Return count of distinct averages
  return sums.size
}
