/**
 * Problem: 2164. Sort Even and Odd Indices Independently
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func sortEvenOdd(nums []int) []int {
	// Separate values at even and odd indices
	even := []int{}
	odd := []int{}

	// Collect elements based on index parity
	for i, num := range nums {
		if i%2 == 0 {
			even = append(even, num)
		} else {
			odd = append(odd, num)
		}
	}

	// Sort even indices in non-decreasing order
	sort.Ints(even)
	// Sort odd indices in non-increasing order
	sort.Slice(odd, func(i, j int) bool {
		return odd[i] > odd[j]
	})

	// Track read positions in sorted even and odd slices
	evenIdx, oddIdx := 0, 0

	// Write sorted values back to original positions
	for i := range nums {
		if i%2 == 0 {
			nums[i] = even[evenIdx]
			evenIdx++
		} else {
			nums[i] = odd[oddIdx]
			oddIdx++
		}
	}

	// Return rearranged array
	return nums
}
