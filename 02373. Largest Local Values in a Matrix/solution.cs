/**
 * Problem: 2373. Largest Local Values in a Matrix
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int[][] LargestLocal(int[][] grid)
  {
    // Calculate the dimensions of the generated matrix
    int rows = grid.Length - 2, columns = grid[0].Length - 2;

    // Store each column's vertical maximum in the current row
    for (int row = 0; row < rows; row++)
    {
      grid[row][0] = Math.Max(grid[row][0], Math.Max(grid[row + 1][0], grid[row + 2][0]));
      grid[row][1] = Math.Max(grid[row][1], Math.Max(grid[row + 1][1], grid[row + 2][1]));

      // Slide across the row to combine three adjacent vertical maximums
      for (int column = 0; column < columns; column++)
      {
        int value = grid[row][column];
        grid[row][column + 2] = Math.Max(grid[row][column + 2], Math.Max(grid[row + 1][column + 2], grid[row + 2][column + 2]));
        grid[row][column] = Math.Max(value, Math.Max(grid[row][column + 1], grid[row][column + 2]));
      }

      // Trim the processed row to the output width
      Array.Resize(ref grid[row], columns);
    }

    // Trim the matrix to the output height and return it
    Array.Resize(ref grid, rows);
    return grid;
  }
}
