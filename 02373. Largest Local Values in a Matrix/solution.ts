/**
 * Problem: 2373. Largest Local Values in a Matrix
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the maximum value in every 3 x 3 submatrix
 *
 * @param grid - Square matrix of integers
 *
 * @returns Maximum values for each 3 x 3 submatrix
 */
const largestLocal = (grid: number[][]): number[][] => {
  // Calculate the side length of the generated matrix
  const size: number = grid.length - 2

  // Initialize the matrix of local maximum values
  const maxLocal: number[][] = Array.from({ length: size }, (): number[] =>
    Array(size).fill(0)
  )

  // Visit each possible 3 x 3 submatrix
  for (let row: number = 0; row < size; row++) {
    for (let column: number = 0; column < size; column++) {
      // Compare every value within the current 3 x 3 submatrix
      for (let offsetRow: number = 0; offsetRow < 3; offsetRow++) {
        for (let offsetColumn: number = 0; offsetColumn < 3; offsetColumn++) {
          maxLocal[row][column] = Math.max(
            maxLocal[row][column],
            grid[row + offsetRow][column + offsetColumn]
          )
        }
      }
    }
  }

  // Return the matrix of local maximum values
  return maxLocal
}
