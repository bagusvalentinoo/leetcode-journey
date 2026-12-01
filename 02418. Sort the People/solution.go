/**
 * Problem: 2418. Sort the People
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func sortPeople(names []string, heights []int) []string {
	// Pair each name with its corresponding height
	people := make([]int, len(names))

	// Store each person's original index
	for i := range people {
		people[i] = i
	}

	// Sort indices from tallest to shortest
	sort.Slice(people, func(firstIndex, secondIndex int) bool {
		return heights[people[firstIndex]] > heights[people[secondIndex]]
	})

	// Store names in sorted height order
	sortedNames := make([]string, len(names))

	// Extract each sorted name
	for i, index := range people {
		sortedNames[i] = names[index]
	}

	// Return names ordered from tallest to shortest
	return sortedNames
}
