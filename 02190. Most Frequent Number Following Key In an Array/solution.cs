/**
 * Problem: 2190. Most Frequent Number Following Key In an Array
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int MostFrequent(int[] nums, int key)
  {
    // Stack-allocated frequency table for values in range [1, 1000]
    Span<int> counts = stackalloc int[1001];

    // Track highest frequency and corresponding target value
    int maxCount = 0, bestTarget = 0;

    // Stop at second-to-last index so i + 1 stays within bounds
    int limit = nums.Length - 1;

    // Scan adjacent pairs for occurrences of key
    for (int i = 0; i < limit; i++)
    {
      // Skip elements that do not match key
      if (nums[i] != key) continue;

      // Increment frequency of the immediately following target
      int target = nums[i + 1];
      counts[target]++;

      // Update best target when a higher frequency is found
      if (counts[target] > maxCount)
      {
        maxCount = counts[target];
        bestTarget = target;
      }
    }

    // Return the target with the maximum count following key
    return bestTarget;
  }
}
