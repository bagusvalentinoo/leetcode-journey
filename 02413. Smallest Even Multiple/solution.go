/**
 * Problem: 2413. Smallest Even Multiple
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func smallestEvenMultiple(n int) int {
	// Return n when it is even; otherwise, double it to make it even
	if n%2 == 0 {
		return n
	}

	// Double odd values to obtain the smallest even multiple
	return n * 2
}
