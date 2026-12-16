/**
 * Problem: 2427. Number of Common Factors
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func commonFactors(a int, b int) int {
	// Compute greatest common divisor using Euclidean algorithm
	for b != 0 {
		a, b = b, a%b
	}

	// Track total number of divisors of gcd(a, b)
	count := 0

	// Iterate up to sqrt(a) to count factor pairs
	for i := 1; i*i <= a; i++ {
		// Skip values that do not divide the gcd
		if a%i != 0 {
			continue
		}

		// Count i and its complementary factor a / i when distinct
		if i*i == a {
			count++
		} else {
			count += 2
		}
	}

	// Return total common factor count
	return count
}
