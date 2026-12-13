/**
 * Problem: 2335. Minimum Amount of Time to Fill Cups
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int fillCups(vector<int> &amount) {
    // Find maximum count among the three cup types
    int maxCups = max({amount[0], amount[1], amount[2]});
    // Compute total number of cups across all types
    int totalCups = amount[0] + amount[1] + amount[2];

    // Return max of largest single type or ceiling of half total cups
    return max(maxCups, (totalCups + 1) / 2);
  }
};
