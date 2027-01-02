/**
 * Problem: 2269. Find the K-Beauty of a Number
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func divisorSubstrings(num int, k int) int {
	// Convert num to string for fixed-length substring slicing
	numStr := strconv.Itoa(num)

	// Track count of valid divisor substrings
	count := 0

	// Slide window of size k across numStr
	for i := 0; i <= len(numStr)-k; i++ {
		// Parse current k-length substring as an integer
		subNum, _ := strconv.Atoi(numStr[i : i+k])

		// Increment count when non-zero substring divides num
		if subNum != 0 && num%subNum == 0 {
			count++
		}
	}

	// Return total k-beauty count
	return count
}
