/**
 * Problem: 2465. Number of Distinct Averages
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func distinctAverages(nums []int) int {
	// Sort array in ascending order to pair smallest and largest elements
	sort.Ints(nums)

	// Store unique pair sums (equivalent to unique averages without division)
	sums := make(map[int]bool)

	// Initialize two pointers at both ends of the sorted array
	left, right := 0, len(nums)-1

	// Pair minimum and maximum elements until pointers meet
	for left < right {
		sums[nums[left]+nums[right]] = true
		left++
		right--
	}

	// Return count of distinct averages
	return len(sums)
}
