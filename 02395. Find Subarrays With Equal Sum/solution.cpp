/**
 * Problem: 2395. Find Subarrays With Equal Sum
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  bool findSubarrays(vector<int> &nums) {
    // Track sums of length-2 subarrays seen so far
    unordered_set<int> seenSums;

    // Iterate through all possible starting indices of length-2 subarrays
    for (int i = 0; i < nums.size() - 1; i++) {
      // Compute sum of the current length-2 subarray
      int currentSum = nums[i] + nums[i + 1];

      // Return true immediately if this sum was already encountered
      if (!seenSums.insert(currentSum).second)
        return true;
    }

    // No duplicate length-2 subarray sums found
    return false;
  }
};
