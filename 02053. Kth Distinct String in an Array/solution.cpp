/**
 * Problem: 2053. Kth Distinct String in an Array
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  string kthDistinct(vector<string> &arr, int k) {
    // Store frequency of each string using string_view to avoid string copies
    unordered_map<string_view, int> freq;
    // Reserve capacity upfront to prevent hash table rehashing
    freq.reserve(arr.size());

    // Count occurrences of every string
    for (const string &str : arr)
      freq[str]++;

    // Traverse arr in original order to find the kth distinct string
    for (const string &str : arr) {
      // Decrement k when a distinct string is encountered
      if (freq.find(str)->second == 1 && --k == 0)
        return str;
    }

    // Return empty string if fewer than k distinct strings exist
    return "";
  }
};
