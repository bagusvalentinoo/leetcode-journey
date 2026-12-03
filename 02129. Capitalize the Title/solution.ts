/**
 * Problem: 2129. Capitalize the Title
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Capitalizes each word according to its length
 *
 * @param title - Title to capitalize
 *
 * @returns Capitalized title
 */
const capitalizeTitle = (title: string): string => {
  // Transform every word, preserving their original spacing
  return title
    .split(' ')
    .map((word: string): string => {
      // Keep short words entirely lowercase
      if (word.length <= 2) return word.toLowerCase()

      // Capitalize longer words and lowercase their remaining letters
      return word[0].toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}
