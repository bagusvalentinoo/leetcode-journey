/**
 * Problem: 2259. Remove Digit From Number to Maximize Result
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Remove one occurrence of digit to maximize the resulting number string
 *
 * @param number - Positive integer string
 * @param digit - Digit character to remove
 *
 * @returns Maximized number string after removing one digit
 */
const removeDigit = (number: string, digit: string): string => {
  // Store length of number and fallback index of last matching digit
  const n: number = number.length
  let removeIndex: number = -1

  // Scan from left to right for the optimal occurrence to remove
  for (let i: number = 0; i < n; i++) {
    if (number[i] === digit) {
      // Track latest occurrence in case no larger successor exists
      removeIndex = i

      // Remove immediately if the next digit is strictly larger
      if (i + 1 < n && number[i + 1] > digit) break
    }
  }

  // Return substring excluding the chosen digit index
  return number.slice(0, removeIndex) + number.slice(removeIndex + 1)
}
