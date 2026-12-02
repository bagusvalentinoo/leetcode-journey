/**
 * Problem: 2475. Number of Unequal Triplets in Array
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func unequalTriplets(nums []int) int {
  // Count occurrences of each distinct value
  count := make(map[int]int)

  // Populate the frequency map
  for _, v := range nums {
    count[v]++
  }

  // Track valid triplets and elements in prior frequency groups
  ans := 0
  left := 0

  // Count triplets with each distinct value as the middle group
  for _, v := range count {
    // Count elements in groups after the current group
    right := len(nums) - left - v

    // Combine one element from each distinct group
    ans += left * right * v

    // Include the current group in subsequent left-side groups
    left += v
  }

  // Return the number of valid triplets
  return ans
}
