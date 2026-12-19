/**
 * Problem: 1961. Check If String Is a Prefix of Array
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  bool isPrefixString(string s, vector<string> &words) {
    // Track current character position in target string s
    int sIndex = 0;
    // Cache target string length
    int sLength = s.size();

    // Check each word in order against remaining characters of s
    for (const string &word : words) {
      // Reject if appending current word exceeds target string length
      if (sIndex + static_cast<int>(word.size()) > sLength)
        return false;

      // Compare each character of current word with corresponding character in
      // s
      for (int i = 0; i < static_cast<int>(word.size()); i++) {
        if (s[sIndex + i] != word[i])
          return false;
      }

      // Advance pointer past matched word
      sIndex += word.size();

      // Return true immediately when entire target string is matched
      if (sIndex == sLength)
        return true;
    }

    // Return false if all words are exhausted before matching s
    return false;
  }
};
