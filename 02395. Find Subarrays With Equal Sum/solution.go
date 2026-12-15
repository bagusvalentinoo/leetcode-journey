/**
 * Problem: 2395. Find Subarrays With Equal Sum
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func findSubarrays(nums []int) bool {
	// Track sums of length-2 subarrays seen so far
	seenSums := make(map[int]bool)

	// Iterate through all possible starting indices of length-2 subarrays
	for i := 0; i < len(nums)-1; i++ {
		// Compute sum of the current length-2 subarray
		currentSum := nums[i] + nums[i+1]

		// Return true immediately if this sum was already encountered
		if seenSums[currentSum] {
			return true
		}

		// Record the current subarray sum
		seenSums[currentSum] = true
	}

	// No duplicate length-2 subarray sums found
	return false
}
