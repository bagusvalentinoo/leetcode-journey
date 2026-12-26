/**
 * Problem: 2485. Find the Pivot Integer
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int pivotInteger(int n) {
    // Compute total sum of integers from 1 to n
    int totalSum = n * (n + 1) / 2;

    // Compute integer square root candidate for pivot x
    int pivot = static_cast<int>(sqrt(totalSum));

    // Return pivot if its square equals totalSum, otherwise -1
    return pivot * pivot == totalSum ? pivot : -1;
  }
};
