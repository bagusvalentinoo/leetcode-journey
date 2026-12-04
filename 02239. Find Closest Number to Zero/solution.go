/**
 * Problem: 2239. Find Closest Number to Zero
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

// Helper function to calculate the absolute value of an integer
func abs(x int) int {
	// Return the absolute value of x
	if x < 0 {
		return -x
	}

	// Return x if it's non-negative
	return x
}

func FindClosestNumber(nums []int) int {
	// Initialize closest with the first number
	closest := nums[0]

	// Iterate through each number by index
	for i := 0; i < len(nums); i++ {
		// Get the current number
		num := nums[i]
		// Calculate the absolute value of the current number
		absNum := abs(num)
		// Calculate the absolute value of the closest number
		absClosest := abs(closest)

		// Update closest if current is closer, or equally close but larger
		if absNum < absClosest || (absNum == absClosest && num > closest) {
			closest = num
		}
	}

	// Return the closest number found
	return closest
}
