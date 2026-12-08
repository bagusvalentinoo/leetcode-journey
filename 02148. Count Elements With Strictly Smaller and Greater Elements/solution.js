/**
 * Problem: 2148. Count Elements With Strictly Smaller and Greater Elements
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Counts elements with both a strictly smaller and strictly greater element
 *
 * @param {number[]} nums - Input array of integers
 *
 * @returns {number} Count of qualifying elements
 */
const countElements = (nums) => {
  // Find minimum and maximum values in the array
  const minVal = Math.min(...nums),
    maxVal = Math.max(...nums)

  // Track count of elements strictly between minVal and maxVal
  let count = 0

  // Count elements that are strictly greater than minVal and strictly less than maxVal
  for (const num of nums) if (num > minVal && num < maxVal) count++

  // Return total count of qualifying elements
  return count
}
