/**
 * Problem: 2259. Remove Digit From Number to Maximize Result
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func removeDigit(number string, digit byte) string {
	// Store length of number and fallback index of last matching digit
	n, removeIndex := len(number), -1

	// Scan from left to right for the optimal occurrence to remove
	for i := 0; i < n; i++ {
		if number[i] == digit {
			// Track latest occurrence in case no larger successor exists
			removeIndex = i

			// Remove immediately if the next digit is strictly larger
			if i+1 < n && number[i+1] > digit {
				break
			}
		}
	}

	// Return string excluding the chosen digit index
	return number[:removeIndex] + number[removeIndex+1:]
}
