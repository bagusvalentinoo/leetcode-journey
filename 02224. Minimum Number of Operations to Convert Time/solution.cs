/**
 * Problem: 2224. Minimum Number of Operations to Convert Time
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int ConvertTime(string current, string correct)
  {
    // Helper to convert "HH:MM" string into total minutes without allocations
    int ToMinutes(string time) => (time[0] - '0') * 600 + (time[1] - '0') * 60 + (time[3] - '0') * 10 + (time[4] - '0');

    // Compute remaining minute difference and initialize operation counter
    int diff = ToMinutes(correct) - ToMinutes(current), operations = 0;

    // Apply 60-minute increments greedily
    operations += diff / 60;
    diff %= 60;

    // Apply 15-minute increments greedily
    operations += diff / 15;
    diff %= 15;

    // Apply 5-minute increments and add remaining 1-minute increments
    operations += diff / 5 + diff % 5;

    // Return minimum operations required
    return operations;
  }
}
