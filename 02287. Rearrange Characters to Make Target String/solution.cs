/**
 * Problem: 2287. Rearrange Characters to Make Target String
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int RearrangeCharacters(string s, string target)
  {
    // Initialize frequency arrays for lowercase letters a-z
    int[] sCount = new int[26], targetCount = new int[26];

    // Count character frequencies in source string s
    foreach (char c in s) sCount[c - 'a']++;

    // Count character frequencies in target string
    foreach (char c in target) targetCount[c - 'a']++;

    // Track minimum ratio across all required characters
    int maxCopies = int.MaxValue;

    // Find bottleneck character limiting the number of target copies
    for (int i = 0; i < 26; i++)
    {
      if (targetCount[i] > 0)
      {
        int copies = sCount[i] / targetCount[i];

        if (copies < maxCopies) maxCopies = copies;
      }
    }

    // Return maximum number of target copies possible
    return maxCopies;
  }
}
