/**
 * Problem: 2293. Min Max Game
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int MinMaxGame(int[] nums)
  {
    // Track active length of the array as it halves each round
    int activeLength = nums.Length;

    // Repeat reduction rounds until a single element remains
    while (activeLength > 1)
    {
      // Halve the active length for the next round
      activeLength >>= 1;

      // Compute each element of the reduced array in-place
      for (int i = 0; i < activeLength; i++)
      {
        // Read the pair of elements for index i
        int left = nums[2 * i], right = nums[2 * i + 1];

        // Apply min for even indices and max for odd indices
        nums[i] = i % 2 == 0 ? Math.Min(left, right) : Math.Max(left, right);
      }
    }

    // Return the last remaining element
    return nums[0];
  }
}
