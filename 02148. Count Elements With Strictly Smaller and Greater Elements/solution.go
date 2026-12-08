/**
 * Problem: 2148. Count Elements With Strictly Smaller and Greater Elements
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func countElements(nums []int) int {
  // Initialize minimum and maximum with the first element
  minVal, maxVal := nums[0], nums[0]

  // Find the global minimum and maximum values in nums
  for _, num := range nums {
    if num < minVal {
      minVal = num
    }
    if num > maxVal {
      maxVal = num
    }
  }

  // Track count of elements strictly between minVal and maxVal
  count := 0

  // Count elements that are strictly greater than minVal and strictly less than maxVal
  for _, num := range nums {
    if num > minVal && num < maxVal {
      count++
    }
  }

  // Return total count of qualifying elements
  return count
}
