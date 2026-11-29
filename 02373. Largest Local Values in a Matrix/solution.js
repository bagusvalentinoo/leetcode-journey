/**
 * Problem: 2373. Largest Local Values in a Matrix
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Finds the maximum value in every 3 x 3 submatrix
 *
 * @param {number[][]} grid - Square matrix of integers
 *
 * @returns {number[][]} Maximum values for each 3 x 3 submatrix
 */
const largestLocal = (grid) => {
  // Calculate the side length of the generated matrix
  const size = grid.length - 2

  // Initialize the matrix of local maximum values
  const maxLocal = []

  // Visit each possible 3 x 3 submatrix
  for (let row = 0; row < size; row++) {
    // Store maximum values for the current output row
    const localValues = []

    for (let column = 0; column < size; column++) {
      // Track the largest value in the current 3 x 3 submatrix
      let maximum = 0

      // Compare every value within the current 3 x 3 submatrix
      for (let offsetRow = 0; offsetRow < 3; offsetRow++) {
        for (let offsetColumn = 0; offsetColumn < 3; offsetColumn++)
          maximum = Math.max(
            maximum,
            grid[row + offsetRow][column + offsetColumn]
          )
      }

      // Append the local maximum to the current output row
      localValues.push(maximum)
    }

    // Append the completed output row
    maxLocal.push(localValues)
  }

  // Return the matrix of local maximum values
  return maxLocal
}
