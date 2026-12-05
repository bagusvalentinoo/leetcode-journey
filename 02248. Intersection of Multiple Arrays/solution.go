/**
 * Problem: 2248. Intersection of Multiple Arrays
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func intersection(nums [][]int) []int {
	// Store number of input arrays and frequency table for values 1..1000
	totalArrays := len(nums)
	counts := make([]int, 1001)

	// Count occurrences of each integer across all arrays
	for _, row := range nums {
		for _, num := range row {
			counts[num]++
		}
	}

	// Collect values appearing in every array in ascending order
	result := []int{}

	// Scan value range 1..1000 so output is naturally sorted
	for value := 1; value <= 1000; value++ {
		if counts[value] == totalArrays {
			result = append(result, value)
		}
	}

	// Return sorted list of common integers
	return result
}
