/**
 * Problem: 2347. Best Poker Hand
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func bestHand(ranks []int, suits []byte) string {
	// Assume all cards have the same suit initially
	isFlush := true

	// Compare each remaining suit against the first card's suit
	for i := 1; i < len(suits); i++ {
		// Mark as not a flush and exit early on suit mismatch
		if suits[i] != suits[0] {
			isFlush = false
			break
		}
	}

	// Return Flush if all five cards share the same suit
	if isFlush {
		return "Flush"
	}

	// Initialize frequency array for ranks 1 through 13
	rankCounts := make([]int, 14)
	// Track the highest frequency of any rank
	maxCount := 0

	// Iterate through each card rank to count occurrences
	for _, rank := range ranks {
		// Increment frequency of the current rank
		rankCounts[rank]++

		// Update maximum rank frequency if current count is higher
		if rankCounts[rank] > maxCount {
			maxCount = rankCounts[rank]
		}
	}

	// Return Three of a Kind if any rank appears at least three times
	if maxCount >= 3 {
		return "Three of a Kind"
	}
	// Return Pair if the highest rank frequency is two
	if maxCount == 2 {
		return "Pair"
	}

	// Default to High Card when no better hand is formed
	return "High Card"
}
