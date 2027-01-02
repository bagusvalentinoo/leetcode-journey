/**
 * Problem: 1796. Second Largest Digit in a String
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int SecondHighest(string s)
  {
    // Track presence of digits 0-9 on the stack
    Span<bool> digits = stackalloc bool[10];

    // Mark each digit character found in the string
    foreach (char currentChar in s)
      if (char.IsDigit(currentChar)) digits[currentChar - '0'] = true;

    // Track whether the largest digit has already been seen
    bool foundLargest = false;

    // Scan from 9 down to 0 to find the second largest digit
    for (int digit = 9; digit >= 0; digit--)
    {
      // Skip digits not present in the string
      if (!digits[digit]) continue;
      // Return the second largest digit once the largest has been passed
      if (foundLargest) return digit;

      // Mark the largest digit as seen
      foundLargest = true;
    }

    // Return -1 if fewer than two distinct digits exist
    return -1;
  }
}
