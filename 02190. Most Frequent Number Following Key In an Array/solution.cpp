/**
 * Problem: 2190. Most Frequent Number Following Key In an Array
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int mostFrequent(vector<int> &nums, int key) {
    // Frequency table for values in range [1, 1000]
    int counts[1001] = {0};

    // Track highest frequency and corresponding target value
    int maxCount = 0, bestTarget = 0;

    // Stop at second-to-last index so i + 1 stays within bounds
    int limit = static_cast<int>(nums.size()) - 1;

    // Scan adjacent pairs for occurrences of key
    for (int i = 0; i < limit; i++) {
      // Skip elements that do not match key
      if (nums[i] != key)
        continue;

      // Increment frequency of the immediately following target
      int target = nums[i + 1];
      counts[target]++;

      // Update best target when a higher frequency is found
      if (counts[target] > maxCount) {
        maxCount = counts[target];
        bestTarget = target;
      }
    }

    // Return the target with the maximum count following key
    return bestTarget;
  }
};
