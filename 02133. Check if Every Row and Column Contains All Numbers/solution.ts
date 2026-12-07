/**
 * Problem: 2133. Check if Every Row and Column Contains All Numbers
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Verify every row and column contains all integers from 1 to n
 *
 * @param matrix - Square matrix of integers
 *
 * @returns True if all rows and columns are valid permutations
 */
const checkValid = (matrix: number[][]): boolean => {
  // Store matrix dimension and separate row/column stamp arrays
  const size: number = matrix.length
  const rowSeen: Int32Array = new Int32Array(size + 1), colSeen: Int32Array = new Int32Array(size + 1)

  // Validate each row and column simultaneously in one inner loop
  for (let i: number = 0; i < size; i++) {
    // Use 1-based stamp for current row and column index
    const stamp: number = i + 1

    // Check row i and column i for duplicate values
    for (let j: number = 0; j < size; j++) {
      const rowValue: number = matrix[i][j], colValue: number = matrix[j][i]
      if (rowSeen[rowValue] === stamp || colSeen[colValue] === stamp) return false
      rowSeen[rowValue] = stamp
      colSeen[colValue] = stamp
    }
  }

  // Return true when all rows and columns contain 1..n without duplicates
  return true
}
