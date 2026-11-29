/**
 * Problem: 2373. Largest Local Values in a Matrix
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func largestLocal(grid [][]int) [][]int {
	// Calculate the side length of the generated matrix
	size := len(grid) - 2

	// Initialize the matrix of local maximum values
	maxLocal := make([][]int, size)
	for row := 0; row < size; row++ {
		maxLocal[row] = make([]int, size)
	}

	// Visit each possible 3 x 3 submatrix
	for row := 0; row < size; row++ {
		for column := 0; column < size; column++ {
			// Compare every value within the current 3 x 3 submatrix
			for offsetRow := 0; offsetRow < 3; offsetRow++ {
				for offsetColumn := 0; offsetColumn < 3; offsetColumn++ {
					if grid[row+offsetRow][column+offsetColumn] > maxLocal[row][column] {
						maxLocal[row][column] = grid[row+offsetRow][column+offsetColumn]
					}
				}
			}
		}
	}

	// Return the matrix of local maximum values
	return maxLocal
}
