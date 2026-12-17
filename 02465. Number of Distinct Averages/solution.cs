/**
 * Problem: 2465. Number of Distinct Averages
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int DistinctAverages(int[] nums)
  {
    // Allocate frequency table for values [0..100] and seen-sums table for [0..200] on the stack
    Span<int> freq = stackalloc int[101];
    Span<bool> seenSums = stackalloc bool[201];

    // Track minimum and maximum values present in nums
    int left = 100, right = 0;

    // Count value frequencies and find min/max bounds
    foreach (int val in nums)
    {
      freq[val]++;

      if (val < left) left = val;
      if (val > right) right = val;
    }

    // Track count of distinct pair sums
    int distinctCount = 0;

    // Pair smallest and largest remaining values using two pointers
    while (left < right)
    {
      // Record unseen pair sum
      if (!seenSums[left + right])
      {
        distinctCount++;
        seenSums[left + right] = true;
      }

      // Consume all pairs between current min and max values
      int pairCount = Math.Min(freq[left], freq[right]);
      freq[left] -= pairCount;
      freq[right] -= pairCount;

      // Advance pointers past exhausted frequencies
      while (left < right && freq[left] == 0) left++;
      while (right > left && freq[right] == 0) right--;
    }

    // Account for any remaining pairs of identical middle elements
    if (freq[left] > 0 && !seenSums[left * 2]) return distinctCount + 1;

    // Return total number of distinct averages
    return distinctCount;
  }
}
