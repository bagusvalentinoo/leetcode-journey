/**
 * Problem: 2133. Check if Every Row and Column Contains All Numbers
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Verify every row and column contains all integers from 1 to n
 *
 * @param {number[][]} matrix - Square matrix of integers
 *
 * @returns {boolean} True if all rows and columns are valid permutations
 */
const checkValid = (matrix) => {
  // Store matrix dimension and separate row/column stamp arrays
  const size = matrix.length
  const rowSeen = new Int32Array(size + 1),
    colSeen = new Int32Array(size + 1)

  // Validate each row and column simultaneously in one inner loop
  for (let i = 0; i < size; i++) {
    // Use 1-based stamp for current row and column index
    const stamp = i + 1

    // Check row i and column i for duplicate values
    for (let j = 0; j < size; j++) {
      const rowValue = matrix[i][j],
        colValue = matrix[j][i]

      if (rowSeen[rowValue] === stamp || colSeen[colValue] === stamp)
        return false

      rowSeen[rowValue] = stamp
      colSeen[colValue] = stamp
    }
  }

  // Return true when all rows and columns contain 1..n without duplicates
  return true
}
