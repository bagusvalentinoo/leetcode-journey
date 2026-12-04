/**
 * Problem: 2239. Find Closest Number to Zero
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Finds the number in an array that is closest to zero
 *
 * @param {number[]} nums - The array of numbers to search
 *
 * @returns {number} The number closest to zero
 */
const findClosestNumber = (nums) => {
  // Initialize closest with the first number
  let closest = nums[0]

  // Iterate through each number by index
  for (let i = 0; i < nums.length; i++) {
    // Get the current number
    const num = nums[i]
    // Calculate the absolute value of the current number
    const absNum = Math.abs(num)
    // Calculate the absolute value of the closest number
    const absClosest = Math.abs(closest)

    // Update closest if current is closer, or equally close but larger
    if (absNum < absClosest || (absNum == absClosest && num > closest))
      closest = num
  }

  // Return the closest number found
  return closest
}
