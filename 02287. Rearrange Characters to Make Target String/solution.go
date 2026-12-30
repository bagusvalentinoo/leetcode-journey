/**
 * Problem: 2287. Rearrange Characters to Make Target String
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func rearrangeCharacters(s string, target string) int {
	// Initialize frequency arrays for lowercase letters a-z
	var sCount, targetCount [26]int

	// Count character frequencies in source string s
	for i := 0; i < len(s); i++ {
		sCount[s[i]-'a']++
	}

	// Count character frequencies in target string
	for i := 0; i < len(target); i++ {
		targetCount[target[i]-'a']++
	}

	// Track minimum ratio across all required characters
	maxCopies := len(s)

	// Find bottleneck character limiting the number of target copies
	for i := 0; i < 26; i++ {
		if targetCount[i] > 0 {
			copies := sCount[i] / targetCount[i]

			if copies < maxCopies {
				maxCopies = copies
			}
		}
	}

	// Return maximum number of target copies possible
	return maxCopies
}
