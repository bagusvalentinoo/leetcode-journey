/**
 * Problem: 2287. Rearrange Characters to Make Target String
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count maximum copies of target that can be formed from characters in s
 *
 * @param {string} s - Source string of lowercase English letters
 * @param {string} target - Target string to form
 *
 * @returns {number} Maximum number of copies of target
 */
const rearrangeCharacters = (s, target) => {
  // Initialize frequency arrays for lowercase letters a-z
  const sCount = new Int32Array(26),
    targetCount = new Int32Array(26)

  // Count character frequencies in source string s
  for (let i = 0; i < s.length; i++) sCount[s.charCodeAt(i) - 97]++

  // Count character frequencies in target string
  for (let i = 0; i < target.length; i++)
    targetCount[target.charCodeAt(i) - 97]++

  // Track minimum ratio across all required characters
  let maxCopies = Infinity

  // Find bottleneck character limiting the number of target copies
  for (let i = 0; i < 26; i++) {
    if (targetCount[i] > 0) {
      const copies = Math.floor(sCount[i] / targetCount[i])

      if (copies < maxCopies) maxCopies = copies
    }
  }

  // Return maximum number of target copies possible
  return maxCopies
}
