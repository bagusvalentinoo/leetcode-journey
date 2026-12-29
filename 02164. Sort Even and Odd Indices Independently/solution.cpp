/**
 * Problem: 2164. Sort Even and Odd Indices Independently
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  vector<int> sortEvenOdd(vector<int> &nums) {
    // Separate values at even and odd indices
    vector<int> even, odd;

    // Collect elements based on index parity
    for (int i = 0; i < nums.size(); i++) {
      if (i % 2 == 0)
        even.push_back(nums[i]);
      else
        odd.push_back(nums[i]);
    }

    // Sort even indices in non-decreasing order
    sort(even.begin(), even.end());
    // Sort odd indices in non-increasing order
    sort(odd.rbegin(), odd.rend());

    // Track read positions in sorted even and odd vectors
    int evenIdx = 0, oddIdx = 0;

    // Write sorted values back to original positions
    for (int i = 0; i < nums.size(); i++) {
      if (i % 2 == 0)
        nums[i] = even[evenIdx++];
      else
        nums[i] = odd[oddIdx++];
    }

    // Return rearranged array
    return nums;
  }
};
