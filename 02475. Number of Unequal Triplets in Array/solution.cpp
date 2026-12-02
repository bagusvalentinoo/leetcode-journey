/**
 * Problem: 2475. Number of Unequal Triplets in Array
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution
{
public:
  int unequalTriplets(vector<int> &nums)
  {
    // Count occurrences of each distinct value
    unordered_map<int, int> count;

    // Populate the frequency map
    for (int value : nums) {
      ++count[value];
    }

    // Track elements in frequency groups before and after the current group
    int left = 0, right = nums.size(), answer = 0;

    // Count triplets with each distinct value as the middle group
    for (auto [value, amount] : count) {
      // Remove the current group from the right side
      right -= amount;

      // Combine one element from each distinct group
      answer += left * amount * right;

      // Include the current group in subsequent left-side groups
      left += amount;
    }

    // Return the number of valid triplets
    return answer;
  }
};
