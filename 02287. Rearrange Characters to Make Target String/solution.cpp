/**
 * Problem: 2287. Rearrange Characters to Make Target String
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int rearrangeCharacters(string s, string target) {
    // Initialize frequency arrays for lowercase letters a-z
    int sCount[26] = {0}, targetCount[26] = {0};

    // Count character frequencies in source string s
    for (char c : s)
      sCount[c - 'a']++;

    // Count character frequencies in target string
    for (char c : target)
      targetCount[c - 'a']++;

    // Track minimum ratio across all required characters
    int maxCopies = INT_MAX;

    // Find bottleneck character limiting the number of target copies
    for (int i = 0; i < 26; i++) {
      if (targetCount[i] > 0) {
        int copies = sCount[i] / targetCount[i];

        if (copies < maxCopies)
          maxCopies = copies;
      }
    }

    // Return maximum number of target copies possible
    return maxCopies;
  }
};
