/**
 * Problem: 2164. Sort Even and Odd Indices Independently
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Sorts even-indexed values non-decreasingly and odd-indexed values non-increasingly
 *
 * @param {number[]} nums - Input integer array
 *
 * @returns {number[]} Rearranged array
 */
const sortEvenOdd = (nums) => {
  const n = nums.length
  // Frequency tables for bounded values [1..100] at even and odd indices
  const evenFreq = new Int32Array(101),
    oddFreq = new Int32Array(101)

  // Count values at even indices
  for (let i = 0; i < n; i += 2) evenFreq[nums[i]]++
  // Count values at odd indices
  for (let i = 1; i < n; i += 2) oddFreq[nums[i]]++

  // Write sorted even-indexed values in non-decreasing order
  for (let val = 1, idx = 0; val <= 100; val++) {
    while (evenFreq[val]-- > 0) {
      nums[idx] = val
      idx += 2
    }
  }

  // Write sorted odd-indexed values in non-increasing order
  for (let val = 100, idx = 1; val >= 1; val--) {
    while (oddFreq[val]-- > 0) {
      nums[idx] = val
      idx += 2
    }
  }

  // Return rearranged array
  return nums
}
