/**
 * Problem: 2293. Min Max Game
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func minMaxGame(nums []int) int {
	// Track active length of the array as it halves each round
	activeLength := len(nums)

	// Repeat reduction rounds until a single element remains
	for activeLength > 1 {
		// Halve the active length for the next round
		activeLength >>= 1

		// Compute each element of the reduced array in-place
		for i := 0; i < activeLength; i++ {
			// Read the pair of elements for index i
			left, right := nums[2*i], nums[2*i+1]

			// Apply min for even indices and max for odd indices
			if i%2 == 0 {
				if left < right {
					nums[i] = left
				} else {
					nums[i] = right
				}
			} else {
				if left > right {
					nums[i] = left
				} else {
					nums[i] = right
				}
			}
		}
	}

	// Return the last remaining element
	return nums[0]
}
