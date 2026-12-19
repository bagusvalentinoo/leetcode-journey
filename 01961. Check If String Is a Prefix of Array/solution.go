/**
 * Problem: 1961. Check If String Is a Prefix of Array
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func isPrefixString(s string, words []string) bool {
	// Track current character position in target string s
	sIndex := 0
	// Cache target string length
	sLength := len(s)

	// Check each word in order against remaining characters of s
	for _, word := range words {
		// Reject if appending current word exceeds target string length
		if sIndex+len(word) > sLength {
			return false
		}

		// Compare each character of current word with corresponding character in s
		for i := 0; i < len(word); i++ {
			if s[sIndex+i] != word[i] {
				return false
			}
		}

		// Advance pointer past matched word
		sIndex += len(word)

		// Return true immediately when entire target string is matched
		if sIndex == sLength {
			return true
		}
	}

	// Return false if all words are exhausted before matching s
	return false
}
