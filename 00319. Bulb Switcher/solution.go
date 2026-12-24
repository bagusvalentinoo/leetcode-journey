/**
 * Problem: 319. Bulb Switcher
 *
 * Difficulty: Medium
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func bulbSwitch(n int) int {
	// Only perfect squares have an odd number of divisors and stay on
	return int(math.Sqrt(float64(n)))
}
