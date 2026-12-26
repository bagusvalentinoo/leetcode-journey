/**
 * Problem: 2485. Find the Pivot Integer
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func pivotInteger(n int) int {
	// Compute total sum of integers from 1 to n
	totalSum := n * (n + 1) / 2

	// Compute integer square root candidate for pivot x
	pivot := int(math.Sqrt(float64(totalSum)))

	// Return pivot if its square equals totalSum, otherwise -1
	if pivot*pivot == totalSum {
		return pivot
	}

	// No valid pivot integer exists
	return -1
}
