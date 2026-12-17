/**
 * Problem: 2465. Number of Distinct Averages
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count distinct averages formed by repeatedly pairing min and max elements
 *
 * @param nums - Input array of integers of even length
 *
 * @returns Number of distinct averages
 */
const distinctAverages = (nums: number[]): number => {
  // Sort array in ascending order to pair smallest and largest elements
  nums.sort((a: number, b: number): number => a - b)

  // Store unique pair sums (equivalent to unique averages without division)
  const sums: Set<number> = new Set()

  // Initialize two pointers at both ends of the sorted array
  let left: number = 0
  let right: number = nums.length - 1

  // Pair minimum and maximum elements until pointers meet
  while (left < right) sums.add(nums[left++] + nums[right--])

  // Return count of distinct averages
  return sums.size
}
