/**
 * Problem: 2303. Calculate Amount Paid in Taxes
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func calculateTax(brackets [][]int, income int) float64 {
	// Track accumulated tax and previous bracket upper bound
	totalTax := 0.0
	prevUpper := 0

	// Iterate through each tax bracket in ascending order
	for _, bracket := range brackets {
		// Stop once remaining income is exhausted
		if income <= prevUpper {
			break
		}

		// Extract bracket bounds and compute taxable amount
		upper, percent := bracket[0], bracket[1]
		taxable := min(income, upper) - prevUpper

		// Add tax for this bracket and advance previous upper bound
		totalTax += float64(taxable*percent) / 100.0
		prevUpper = upper
	}

	// Return total tax owed
	return totalTax
}
