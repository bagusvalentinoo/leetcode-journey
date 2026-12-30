/**
 * Problem: 2053. Kth Distinct String in an Array
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public string KthDistinct(string[] arr, int k)
  {
    // Stack-allocate distinctness flags (arr.Length <= 1000) to avoid heap allocation
    Span<bool> isDistinct = stackalloc bool[arr.Length];
    // Pre-size dictionary mapping each string to its first-seen index
    Dictionary<string, int> firstIndex = new(arr.Length);
    // Track total number of currently distinct strings
    int distinctCount = 0;

    // Mark first occurrences as distinct and clear flags on duplicates
    for (int i = 0; i < arr.Length; i++)
    {
      if (firstIndex.TryAdd(arr[i], i))
      {
        isDistinct[i] = true;
        distinctCount++;
      }
      else
      {
        int idx = firstIndex[arr[i]];

        if (isDistinct[idx])
        {
          isDistinct[idx] = false;
          distinctCount--;
        }
      }
    }

    // Early exit if fewer than k distinct strings exist
    if (distinctCount < k) return "";

    // Scan stack-allocated flags without any dictionary lookups
    for (int i = 0; i < isDistinct.Length; i++)
      if (isDistinct[i] && --k == 0) return arr[i];

    // Return empty string if fewer than k distinct strings exist
    return "";
  }
}
