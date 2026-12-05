/**
 * Problem: 2248. Intersection of Multiple Arrays
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find integers present in every array, sorted in ascending order
 *
 * @param nums - 2D array of distinct positive integers
 *
 * @returns Sorted integers common to all arrays
 */
const intersection = (nums: number[][]): number[] => {
  // Store number of input arrays and frequency table for values 1..1000
  const totalArrays: number = nums.length
  const counts: Int32Array = new Int32Array(1001)

  // Count occurrences of each integer across all arrays
  for (const row of nums) {
    for (const num of row) counts[num]++
  }

  // Collect values appearing in every array in ascending order
  const result: number[] = []

  // Scan value range 1..1000 so output is naturally sorted
  for (let value: number = 1; value <= 1000; value++) {
    if (counts[value] === totalArrays) result.push(value)
  }

  // Return sorted list of common integers
  return result
}
