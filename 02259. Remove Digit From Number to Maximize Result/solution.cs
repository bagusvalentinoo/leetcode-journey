/**
 * Problem: 2259. Remove Digit From Number to Maximize Result
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public string RemoveDigit(string number, char digit)
  {
    // Store length of number and fallback index of last matching digit
    int n = number.Length, removeIndex = -1;

    // Scan from left to right for the optimal occurrence to remove
    for (int i = 0; i < n; i++)
    {
      if (number[i] == digit)
      {
        // Track latest occurrence in case no larger successor exists
        removeIndex = i;

        // Remove immediately if the next digit is strictly larger
        if (i + 1 < n && number[i + 1] > digit) break;
      }
    }

    // Return string with the chosen digit index removed
    return number.Remove(removeIndex, 1);
  }
}
