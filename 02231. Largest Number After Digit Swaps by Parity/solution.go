/**
 * Problem: 2231. Largest Number After Digit Swaps by Parity
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func largestInteger(num int) int {
	// Store frequency of each digit 0-9 and extracted digits in reverse order
	counts := make([]int, 10)
	digits := []int{}

	// Extract digits from least significant to most significant
	for num > 0 {
		// Get current least significant digit
		digit := num % 10

		// Record digit frequency and position
		counts[digit]++
		digits = append(digits, digit)

		// Advance to next digit
		num /= 10
	}

	// Track largest available even and odd digits and reconstructed result
	evenDigit, oddDigit, result := 8, 9, 0

	// Reconstruct number from most significant to least significant digit
	for i := len(digits) - 1; i >= 0; i-- {
		// Check if current position holds an even digit
		if digits[i]%2 == 0 {
			// Find largest remaining even digit
			for counts[evenDigit] == 0 {
				evenDigit -= 2
			}

			// Append digit to result and decrement its count
			result = result*10 + evenDigit
			counts[evenDigit]--
		} else {
			// Find largest remaining odd digit
			for counts[oddDigit] == 0 {
				oddDigit -= 2
			}

			// Append digit to result and decrement its count
			result = result*10 + oddDigit
			counts[oddDigit]--
		}
	}

	// Return largest possible number after parity-preserving swaps
	return result
}
