/**
 * Problem: 319. Bulb Switcher
 *
 * Difficulty: Medium
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int BulbSwitch(int n)
  {
    // Only perfect squares have an odd number of divisors and stay on
    return (int)Math.Sqrt(n);
  }
}
