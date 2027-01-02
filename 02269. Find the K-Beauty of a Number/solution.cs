/**
 * Problem: 2269. Find the K-Beauty of a Number
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int DivisorSubstrings(int num, int k)
  {
    // Convert num to string for fixed-length substring slicing
    string numStr = num.ToString();

    // Track count of valid divisor substrings
    int count = 0;

    // Slide window of size k across numStr
    for (int i = 0; i <= numStr.Length - k; i++)
    {
      // Parse current k-length substring as an integer
      int subNum = int.Parse(numStr.Substring(i, k));

      // Increment count when non-zero substring divides num
      if (subNum != 0 && num % subNum == 0) count++;
    }

    // Return total k-beauty count
    return count;
  }
}
