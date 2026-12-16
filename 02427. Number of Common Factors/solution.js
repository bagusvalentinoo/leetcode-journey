/**
 * Problem: 2427. Number of Common Factors
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Count the number of common factors of two positive integers
 *
 * @param {number} a - First positive integer
 * @param {number} b - Second positive integer
 *
 * @returns {number} Number of common factors dividing both a and b
 */
const commonFactors = (a, b) => {
  // Compute greatest common divisor using Euclidean algorithm
  while (b !== 0) {
    const temp = b
    b = a % b
    a = temp
  }

  // Track total number of divisors of gcd(a, b)
  let count = 0

  // Iterate up to sqrt(a) to count factor pairs
  for (let i = 1; i * i <= a; i++) {
    // Skip values that do not divide the gcd
    if (a % i !== 0) continue

    // Count i and its complementary factor a / i when distinct
    count += i * i === a ? 1 : 2
  }

  // Return total common factor count
  return count
}
