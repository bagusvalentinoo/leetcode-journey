/**
 * Problem: 2053. Kth Distinct String in an Array
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func kthDistinct(arr []string, k int) string {
	// Store frequency of each string in arr
	freq := make(map[string]int, len(arr))

	// Count occurrences of every string
	for _, str := range arr {
		freq[str]++
	}

	// Traverse arr in original order to find the kth distinct string
	for _, str := range arr {
		// Decrement k when a distinct string is encountered
		if freq[str] == 1 {
			k--
			if k == 0 {
				return str
			}
		}
	}

	// Return empty string if fewer than k distinct strings exist
	return ""
}
