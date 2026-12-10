/**
 * Problem: 2224. Minimum Number of Operations to Convert Time
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int convertTime(string current, string correct) {
    // Helper to convert "HH:MM" string into total minutes since 00:00
    auto toMinutes = [](const string &time) {
      return stoi(time.substr(0, 2)) * 60 + stoi(time.substr(3, 2));
    };

    // Compute remaining minute difference and initialize operation counter
    int diff = toMinutes(correct) - toMinutes(current);
    int operations = 0;

    // Greedily apply largest valid minute increments first
    for (int step : {60, 15, 5, 1}) {
      // Add maximum possible operations of current step size
      operations += diff / step;
      // Reduce remaining difference by covered minutes
      diff %= step;
    }

    // Return minimum operations required
    return operations;
  }
};
