/**
 * Problem: 2475. Number of Unequal Triplets in Array
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count triplets containing three distinct values
 *
 * @param nums - Input array of positive integers
 *
 * @returns Number of unequal triplets
 */
const unequalTriplets = (nums: number[]): number => {
  // Count occurrences of each distinct value
  const numDict: Map<number, number> = new Map()

  // Populate the frequency map
  for (let n of nums) {
    numDict.set(n, (numDict.get(n) ?? 0) + 1)
  }

  // Track elements in frequency groups before and after the current group
  let left: number = 0
  let right: number = nums.length
  let cnt: number = 0

  // Count triplets with each distinct value as the middle group
  for (let f of numDict.values()) {
    // Remove the current group from the right side
    right -= f

    // Combine one element from each distinct group
    cnt += left * f * right

    // Include the current group in subsequent left-side groups
    left += f
  }

  // Return the number of valid triplets
  return cnt
}
