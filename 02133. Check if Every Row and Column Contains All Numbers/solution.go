/**
 * Problem: 2133. Check if Every Row and Column Contains All Numbers
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func checkValid(matrix [][]int) bool {
  // Allocate fixed-size stack arrays for row and column stamps
  rowSeen, colSeen := [101]int{}, [101]int{}

  // Validate each row and column simultaneously in one inner loop
  for i := range matrix {
    // Use 1-based stamp for current row and column index
    stamp := i + 1

    // Check row i and column i for duplicate values
    for j := range matrix {
      rowValue, colValue := matrix[i][j], matrix[j][i]
      if rowSeen[rowValue] == stamp || colSeen[colValue] == stamp {
        return false
      }
      rowSeen[rowValue], colSeen[colValue] = stamp, stamp
    }
  }

  // Return true when all rows and columns contain 1..n without duplicates
  return true
}
