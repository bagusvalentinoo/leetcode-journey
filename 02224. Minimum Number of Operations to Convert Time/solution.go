/**
 * Problem: 2224. Minimum Number of Operations to Convert Time
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func convertTime(current string, correct string) int {
	// Helper to convert "HH:MM" string into total minutes since 00:00
	toMinutes := func(time string) int {
		hours := int(time[0]-'0')*10 + int(time[1]-'0')
		minutes := int(time[3]-'0')*10 + int(time[4]-'0')
		return hours*60 + minutes
	}

	// Compute remaining minute difference and initialize operation counter
	diff := toMinutes(correct) - toMinutes(current)
	operations := 0

	// Greedily apply largest valid minute increments first
	for _, step := range []int{60, 15, 5, 1} {
		// Add maximum possible operations of current step size
		operations += diff / step
		// Reduce remaining difference by covered minutes
		diff %= step
	}

	// Return minimum operations required
	return operations
}
