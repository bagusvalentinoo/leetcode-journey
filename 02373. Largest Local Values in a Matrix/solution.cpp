/**
 * Problem: 2373. Largest Local Values in a Matrix
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  vector<vector<int>> largestLocal(vector<vector<int>> &grid) {
    // Calculate the side length of the generated matrix
    int size = grid.size() - 2;

    // Initialize the matrix of local maximum values
    vector<vector<int>> maxLocal(size, vector<int>(size));

    // Visit each possible 3 x 3 submatrix
    for (int row = 0; row < size; row++) {
      for (int column = 0; column < size; column++) {
        // Compare every value within the current 3 x 3 submatrix
        for (int offsetRow = 0; offsetRow < 3; offsetRow++) {
          for (int offsetColumn = 0; offsetColumn < 3; offsetColumn++) {
            maxLocal[row][column] =
                max(maxLocal[row][column],
                    grid[row + offsetRow][column + offsetColumn]);
          }
        }
      }
    }

    // Return the matrix of local maximum values
    return maxLocal;
  }
};
