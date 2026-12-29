/**
 * Problem: 2164. Sort Even and Odd Indices Independently
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int[] SortEvenOdd(int[] nums)
  {
    int n = nums.Length;
    // Stack-allocated frequency tables for bounded values [1..100]
    Span<int> evenFreq = stackalloc int[101];
    Span<int> oddFreq = stackalloc int[101];

    // Count values at even indices
    for (int i = 0; i < n; i += 2) evenFreq[nums[i]]++;
    // Count values at odd indices
    for (int i = 1; i < n; i += 2) oddFreq[nums[i]]++;

    // Write sorted even-indexed values in non-decreasing order
    for (int val = 1, idx = 0; val <= 100; val++)
    {
      while (evenFreq[val]-- > 0)
      {
        nums[idx] = val;
        idx += 2;
      }
    }

    // Write sorted odd-indexed values in non-increasing order
    for (int val = 100, idx = 1; val >= 1; val--)
    {
      while (oddFreq[val]-- > 0)
      {
        nums[idx] = val;
        idx += 2;
      }
    }

    // Return rearranged array
    return nums;
  }
}
