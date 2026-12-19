/**
 * Problem: 1961. Check If String Is a Prefix of Array
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Determine whether s is a prefix string formed by concatenating the first k words
 *
 * @param s - Target string to match
 * @param words - Array of prefix candidate words
 *
 * @returns True if s is a prefix string of words, false otherwise
 */
const isPrefixString = (s: string, words: string[]): boolean => {
  // Track current character position in target string s
  let sIndex: number = 0
  // Cache target string length
  const sLength: number = s.length

  // Check each word in order against remaining characters of s
  for (const word of words) {
    // Reject if appending current word exceeds target string length
    if (sIndex + word.length > sLength) return false

    // Compare each character of current word with corresponding character in s
    for (let i: number = 0; i < word.length; i++) {
      if (s[sIndex + i] !== word[i]) return false
    }

    // Advance pointer past matched word
    sIndex += word.length

    // Return true immediately when entire target string is matched
    if (sIndex === sLength) return true
  }

  // Return false if all words are exhausted before matching s
  return false
}
