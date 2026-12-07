/**
 * Problem: 2133. Check if Every Row and Column Contains All Numbers
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public bool CheckValid(int[][] matrix)
  {
    // Store matrix dimension and stack-allocated row/column stamp arrays
    int size = matrix.Length;
    Span<int> rowSeen = stackalloc int[size + 1];
    Span<int> colSeen = stackalloc int[size + 1];

    // Validate each row and column simultaneously in one inner loop
    for (int i = 0; i < size; i++)
    {
      // Use 1-based stamp for current row and column index
      int stamp = i + 1;

      // Check row i and column i for duplicate values
      for (int j = 0; j < size; j++)
      {
        int rowValue = matrix[i][j], colValue = matrix[j][i];
        if (rowSeen[rowValue] == stamp || colSeen[colValue] == stamp) return false;
        rowSeen[rowValue] = stamp;
        colSeen[colValue] = stamp;
      }
    }

    // Return true when all rows and columns contain 1..n without duplicates
    return true;
  }
}
