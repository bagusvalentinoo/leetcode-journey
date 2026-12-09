/**
 * Problem: 2190. Most Frequent Number Following Key In an Array
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func mostFrequent(nums []int, key int) int {
  // Frequency table for values in range [1, 1000]
  var counts [1001]int

  // Track highest frequency and corresponding target value
  maxCount, bestTarget := 0, 0

  // Stop at second-to-last index so i + 1 stays within bounds
  limit := len(nums) - 1

  // Scan adjacent pairs for occurrences of key
  for i := 0; i < limit; i++ {
    // Skip elements that do not match key
    if nums[i] != key {
      continue
    }

    // Increment frequency of the immediately following target
    target := nums[i+1]
    counts[target]++

    // Update best target when a higher frequency is found
    if counts[target] > maxCount {
      maxCount = counts[target]
      bestTarget = target
    }
  }

  // Return the target with the maximum count following key
  return bestTarget
}
