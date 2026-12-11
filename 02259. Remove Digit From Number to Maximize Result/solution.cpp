/**
 * Problem: 2259. Remove Digit From Number to Maximize Result
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  string removeDigit(string number, char digit) {
    // Store length of number and fallback index of last matching digit
    int n = number.size(), removeIndex = -1;

    // Scan from left to right for the optimal occurrence to remove
    for (int i = 0; i < n; i++) {
      if (number[i] == digit) {
        // Track latest occurrence in case no larger successor exists
        removeIndex = i;

        // Remove immediately if the next digit is strictly larger
        if (i + 1 < n && number[i + 1] > digit)
          break;
      }
    }

    // Return substring excluding the chosen digit index
    return number.substr(0, removeIndex) + number.substr(removeIndex + 1);
  }
};
