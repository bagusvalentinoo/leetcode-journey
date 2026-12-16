/**
 * Problem: 2427. Number of Common Factors
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int CommonFactors(int a, int b)
  {
    // Compute greatest common divisor using Euclidean algorithm
    while (b != 0)
    {
      int temp = b;
      b = a % b;
      a = temp;
    }

    // Track total number of divisors of gcd(a, b)
    int count = 0;

    // Iterate up to sqrt(a) to count factor pairs
    for (int i = 1; i * i <= a; i++)
    {
      // Skip values that do not divide the gcd
      if (a % i != 0) continue;

      // Count i and its complementary factor a / i when distinct
      count += i * i == a ? 1 : 2;
    }

    // Return total common factor count
    return count;
  }
}
