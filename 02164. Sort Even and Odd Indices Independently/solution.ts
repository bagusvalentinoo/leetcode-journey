/**
 * Problem: 2164. Sort Even and Odd Indices Independently
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Sorts even-indexed values non-decreasingly and odd-indexed values non-increasingly
 *
 * @param nums - Input integer array
 *
 * @returns Rearranged array
 */
const sortEvenOdd = (nums: number[]): number[] => {
  const n: number = nums.length
  // Frequency tables for bounded values [1..100] at even and odd indices
  const evenFreq: Int32Array = new Int32Array(101),
    oddFreq: Int32Array = new Int32Array(101)

  // Count values at even indices
  for (let i: number = 0; i < n; i += 2) evenFreq[nums[i]]++
  // Count values at odd indices
  for (let i: number = 1; i < n; i += 2) oddFreq[nums[i]]++

  // Write sorted even-indexed values in non-decreasing order
  for (let val: number = 1, idx: number = 0; val <= 100; val++) {
    while (evenFreq[val]-- > 0) {
      nums[idx] = val
      idx += 2
    }
  }

  // Write sorted odd-indexed values in non-increasing order
  for (let val: number = 100, idx: number = 1; val >= 1; val--) {
    while (oddFreq[val]-- > 0) {
      nums[idx] = val
      idx += 2
    }
  }

  // Return rearranged array
  return nums
}
