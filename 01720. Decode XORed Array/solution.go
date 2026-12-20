/**
 * Problem: 1720. Decode XORed Array
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func decode(encoded []int, first int) []int {
	// Initialize decoded array with size len(encoded) + 1
	arr := make([]int, len(encoded)+1)

	// Set the first element of the decoded array
	arr[0] = first

	// Recover each subsequent element using arr[i + 1] = arr[i] ^ encoded[i]
	for i, val := range encoded {
		arr[i+1] = arr[i] ^ val
	}

	// Return the decoded original array
	return arr
}
