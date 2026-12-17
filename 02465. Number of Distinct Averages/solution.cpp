/**
 * Problem: 2465. Number of Distinct Averages
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int distinctAverages(vector<int> &nums) {
    // Sort array in ascending order to pair smallest and largest elements
    sort(nums.begin(), nums.end());

    // Store unique pair sums (equivalent to unique averages without division)
    unordered_set<int> sums;

    // Initialize two pointers at both ends of the sorted array
    int left = 0, right = nums.size() - 1;

    // Pair minimum and maximum elements until pointers meet
    while (left < right)
      sums.insert(nums[left++] + nums[right--]);

    // Return count of distinct averages
    return sums.size();
  }
};
