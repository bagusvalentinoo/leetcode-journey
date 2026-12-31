/**
 * Problem: 2231. Largest Number After Digit Swaps by Parity
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int LargestInteger(int num)
  {
    // Store frequency of each digit 0-9 and extracted digits in reverse order
    int[] counts = new int[10];
    List<int> digits = new List<int>();

    // Extract digits from least significant to most significant
    while (num > 0)
    {
      // Get current least significant digit
      int digit = num % 10;

      // Record digit frequency and position
      counts[digit]++;
      digits.Add(digit);

      // Advance to next digit
      num /= 10;
    }

    // Track largest available even and odd digits and reconstructed result
    int evenDigit = 8, oddDigit = 9, result = 0;

    // Reconstruct number from most significant to least significant digit
    for (int i = digits.Count - 1; i >= 0; i--)
    {
      // Check if current position holds an even digit
      if (digits[i] % 2 == 0)
      {
        // Find largest remaining even digit
        while (counts[evenDigit] == 0) evenDigit -= 2;

        // Append digit to result and decrement its count
        result = result * 10 + evenDigit;
        counts[evenDigit]--;
      }
      else
      {
        // Find largest remaining odd digit
        while (counts[oddDigit] == 0) oddDigit -= 2;

        // Append digit to result and decrement its count
        result = result * 10 + oddDigit;
        counts[oddDigit]--;
      }
    }

    // Return largest possible number after parity-preserving swaps
    return result;
  }
}
