/**
 * Problem: 2231. Largest Number After Digit Swaps by Parity
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Rearranges digits by parity in descending order to maximize value
 *
 * @param num - Positive integer to maximize
 *
 * @returns Largest possible value after parity-preserving swaps
 */
const largestInteger = (num: number): number => {
  // Store frequency of each digit 0-9 and extracted digits in reverse order
  const counts: Int32Array = new Int32Array(10),
    digits: number[] = []

  // Extract digits from least significant to most significant
  while (num > 0) {
    // Get current least significant digit
    const digit: number = num % 10

    // Record digit frequency and position
    counts[digit]++
    digits.push(digit)

    // Advance to next digit
    num = (num - digit) / 10
  }

  // Track largest available even and odd digits and reconstructed result
  let evenDigit: number = 8,
    oddDigit: number = 9,
    result: number = 0

  // Reconstruct number from most significant to least significant digit
  for (let i: number = digits.length - 1; i >= 0; i--) {
    // Check if current position holds an even digit
    if (digits[i] % 2 === 0) {
      // Find largest remaining even digit
      while (counts[evenDigit] === 0) evenDigit -= 2

      // Append digit to result and decrement its count
      result = result * 10 + evenDigit
      counts[evenDigit]--
    } else {
      // Find largest remaining odd digit
      while (counts[oddDigit] === 0) oddDigit -= 2

      // Append digit to result and decrement its count
      result = result * 10 + oddDigit
      counts[oddDigit]--
    }
  }

  // Return largest possible number after parity-preserving swaps
  return result
}
