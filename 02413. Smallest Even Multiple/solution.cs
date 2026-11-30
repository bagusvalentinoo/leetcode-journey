/**
 * Problem: 2413. Smallest Even Multiple
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int SmallestEvenMultiple(int n)
  {
    // Return n when it is even; otherwise, double it to make it even
    return n % 2 == 0 ? n : n * 2;
  }
}
