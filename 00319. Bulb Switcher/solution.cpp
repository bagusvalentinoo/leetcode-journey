/**
 * Problem: 319. Bulb Switcher
 *
 * Difficulty: Medium
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int bulbSwitch(int n) {
    // Only perfect squares have an odd number of divisors and stay on
    return static_cast<int>(sqrt(n));
  }
};
