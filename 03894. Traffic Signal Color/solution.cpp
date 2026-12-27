/**
 * Problem: 3894. Traffic Signal Color
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  string trafficSignal(int timer) {
    // Check if timer is 0 for Green signal
    if (timer == 0)
      return "Green";
    // Check if timer is 30 for Orange signal
    if (timer == 30)
      return "Orange";
    // Check if timer is in (30, 90] for Red signal
    if (timer > 30 && timer <= 90)
      return "Red";

    // Return Invalid when no condition matches
    return "Invalid";
  }
};
