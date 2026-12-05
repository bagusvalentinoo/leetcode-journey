/**
 * Problem: 2248. Intersection of Multiple Arrays
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  vector<int> intersection(vector<vector<int>> &nums) {
    // Store number of input arrays and frequency table for values 1..1000
    int totalArrays = nums.size();
    int counts[1001] = {0};

    // Count occurrences of each integer across all arrays
    for (const auto &row : nums) {
      for (int num : row)
        counts[num]++;
    }

    // Collect values appearing in every array in ascending order
    vector<int> result;

    // Scan value range 1..1000 so output is naturally sorted
    for (int value = 1; value <= 1000; value++) {
      if (counts[value] == totalArrays)
        result.push_back(value);
    }

    // Return sorted list of common integers
    return result;
  }
};
