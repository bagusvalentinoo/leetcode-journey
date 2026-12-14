/**
 * Problem: 2347. Best Poker Hand
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  string bestHand(vector<int> &ranks, vector<char> &suits) {
    // Assume all cards have the same suit initially
    bool isFlush = true;

    // Compare each remaining suit against the first card's suit
    for (int i = 1; i < suits.size(); i++) {
      // Mark as not a flush and exit early on suit mismatch
      if (suits[i] != suits[0]) {
        isFlush = false;
        break;
      }
    }

    // Return Flush if all five cards share the same suit
    if (isFlush)
      return "Flush";

    // Initialize frequency array for ranks 1 through 13
    int rankCounts[14] = {};
    // Track the highest frequency of any rank
    int maxCount = 0;

    // Iterate through each card rank to count occurrences
    for (int rank : ranks) {
      // Increment and retrieve frequency of the current rank
      int count = ++rankCounts[rank];

      // Update maximum rank frequency if current count is higher
      if (count > maxCount)
        maxCount = count;
    }

    // Return Three of a Kind if any rank appears at least three times
    if (maxCount >= 3)
      return "Three of a Kind";
    // Return Pair if the highest rank frequency is two
    if (maxCount == 2)
      return "Pair";

    // Default to High Card when no better hand is formed
    return "High Card";
  }
};
