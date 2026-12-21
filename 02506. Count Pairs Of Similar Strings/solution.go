/**
 * Problem: 2506. Count Pairs Of Similar Strings
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func similarPairs(words []string) int {
	// Store frequency of each character bitmask seen so far
	maskCounts := make(map[int]int)
	// Track total number of similar pairs
	pairCount := 0

	// Process each word in the array
	for _, word := range words {
		// Build a 26-bit mask representing distinct characters in the word
		charMask := 0

		// Set the bit corresponding to each character
		for i := 0; i < len(word); i++ {
			charMask |= 1 << (word[i] - 'a')
		}

		// Each matching previous word forms a new valid pair with the current word
		pairCount += maskCounts[charMask]
		// Increment frequency for this character mask
		maskCounts[charMask]++
	}

	// Return total count of similar pairs
	return pairCount
}
