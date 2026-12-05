/**
 * Problem: 2248. Intersection of Multiple Arrays
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public IList<int> Intersection(int[][] nums)
  {
    // Store number of input arrays and frequency table for values 1..1000
    int totalArrays = nums.Length;
    int[] counts = new int[1001];

    // Count occurrences of each integer across all arrays
    foreach (int[] row in nums)
    {
      foreach (int num in row) counts[num]++;
    }

    // Collect values appearing in every array in ascending order
    List<int> result = new List<int>();

    // Scan value range 1..1000 so output is naturally sorted
    for (int value = 1; value <= 1000; value++)
    {
      if (counts[value] == totalArrays) result.Add(value);
    }

    // Return sorted list of common integers
    return result;
  }
}
