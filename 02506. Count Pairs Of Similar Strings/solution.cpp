/**
 * Problem: 2506. Count Pairs Of Similar Strings
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int similarPairs(vector<string> &words) {
    // Store frequency of each character bitmask seen so far
    unordered_map<int, int> maskCounts;
    // Track total number of similar pairs
    int pairCount = 0;

    // Process each word in the array
    for (const string &word : words) {
      // Build a 26-bit mask representing distinct characters in the word
      int charMask = 0;

      // Set the bit corresponding to each character
      for (char c : word)
        charMask |= 1 << (c - 'a');

      // Each matching previous word forms a new valid pair with the current
      // word
      pairCount += maskCounts[charMask];
      // Increment frequency for this character mask
      maskCounts[charMask]++;
    }

    // Return total count of similar pairs
    return pairCount;
  }
};
