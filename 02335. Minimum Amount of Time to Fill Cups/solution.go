/**
 * Problem: 2335. Minimum Amount of Time to Fill Cups
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func fillCups(amount []int) int {
	// Initialize maximum count and total cups across all types
	maxCups := max(amount[0], amount[1], amount[2])
	totalCups := amount[0] + amount[1] + amount[2]

	// Return max of largest single type or ceiling of half total cups
	return max(maxCups, (totalCups+1)/2)
}
