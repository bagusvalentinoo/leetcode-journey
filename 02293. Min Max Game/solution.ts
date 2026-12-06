/**
 * Problem: 2293. Min Max Game
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Simulate alternating min-max reductions in-place until one element remains
 *
 * @param nums - Power-of-two length array of integers
 *
 * @returns Final remaining integer
 */
const minMaxGame = (nums: number[]): number => {
  // Track active length of the array as it halves each round
  let activeLength: number = nums.length

  // Repeat reduction rounds until a single element remains
  while (activeLength > 1) {
    // Halve the active length for the next round
    activeLength >>= 1

    // Compute each element of the reduced array in-place
    for (let i: number = 0; i < activeLength; i++) {
      // Read the pair of elements for index i
      const left: number = nums[2 * i],
        right: number = nums[2 * i + 1]

      // Apply min for even indices and max for odd indices
      nums[i] = i % 2 === 0 ? Math.min(left, right) : Math.max(left, right)
    }
  }

  // Return the last remaining element
  return nums[0]
}
