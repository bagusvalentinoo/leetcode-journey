/**
 * Problem: 2335. Minimum Amount of Time to Fill Cups
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int FillCups(int[] amount)
  {
    // Find maximum count among the three cup types
    int maxCups = Math.Max(amount[0], Math.Max(amount[1], amount[2]));
    // Compute total number of cups across all types
    int totalCups = amount[0] + amount[1] + amount[2];

    // Return max of largest single type or ceiling of half total cups
    return Math.Max(maxCups, (totalCups + 1) / 2);
  }
}
