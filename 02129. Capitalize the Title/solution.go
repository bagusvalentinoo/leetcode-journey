/**
 * Problem: 2129. Capitalize the Title
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func capitalizeTitle(title string) string {
	// Split the title into its individual words
	words := strings.Split(title, " ")

	// Normalize each word based on its length
	for i, word := range words {
		// Keep short words entirely lowercase
		if len(word) <= 2 {
			words[i] = strings.ToLower(word)
			continue
		}

		// Capitalize longer words and lowercase their remaining letters
		words[i] = strings.ToUpper(word[:1]) + strings.ToLower(word[1:])
	}

	// Join the normalized words into the capitalized title
	return strings.Join(words, " ")
}
