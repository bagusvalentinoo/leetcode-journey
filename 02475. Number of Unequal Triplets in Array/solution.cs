/**
 * Problem: 2475. Number of Unequal Triplets in Array
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int UnequalTriplets(int[] nums)
  {
    // Count occurrences of each distinct value
    Dictionary<int, int> dict = new Dictionary<int, int>();

    // Populate the frequency dictionary
    foreach (int num in nums)
    {
      _ = dict.TryAdd(num, 0);
      dict[num]++;
    }

    // Track elements in frequency groups before and after the current group
    int left = 0;
    int right = nums.Length;
    int cnt = 0;

    // Count triplets with each distinct value as the middle group
    foreach (var kvp in dict)
    {
      // Read and remove the current group from the right side
      int current = kvp.Value;
      right -= current;

      // Combine one element from each distinct group
      cnt += right * current * left;

      // Include the current group in subsequent left-side groups
      left += current;
    }

    // Return the number of valid triplets
    return cnt;
  }
}
