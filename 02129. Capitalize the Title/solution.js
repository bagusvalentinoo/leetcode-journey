/**
 * Problem: 2129. Capitalize the Title
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Capitalizes each word according to its length
 *
 * @param {string} title - Title to capitalize
 *
 * @returns {string} Capitalized title
 */
const capitalizeTitle = (title) => {
  // Transform every word, preserving their original spacing
  return title
    .split(' ')
    .map((word) => {
      // Keep short words entirely lowercase
      if (word.length <= 2) return word.toLowerCase()

      // Capitalize longer words and lowercase their remaining letters
      return word[0].toUpperCase() + word.slice(1).toLowerCase()
    })
    .join(' ')
}
