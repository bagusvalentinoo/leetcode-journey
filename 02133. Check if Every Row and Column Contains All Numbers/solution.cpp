/**
 * Problem: 2133. Check if Every Row and Column Contains All Numbers
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  bool checkValid(vector<vector<int>> &matrix) {
    // Store matrix dimension and stack-allocated row/column stamp arrays
    int size = matrix.size();
    int rowSeen[101] = {}, colSeen[101] = {};

    // Validate each row and column simultaneously in one inner loop
    for (int i = 0; i < size; i++) {
      // Use 1-based stamp for current row and column index
      int stamp = i + 1;

      // Check row i and column i for duplicate values
      for (int j = 0; j < size; j++) {
        int rowValue = matrix[i][j], colValue = matrix[j][i];
        if (rowSeen[rowValue] == stamp || colSeen[colValue] == stamp) return false;
        rowSeen[rowValue] = stamp;
        colSeen[colValue] = stamp;
      }
    }

    // Return true when all rows and columns contain 1..n without duplicates
    return true;
  }
};
