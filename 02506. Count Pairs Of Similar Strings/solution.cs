/**
 * Problem: 2506. Count Pairs Of Similar Strings
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int SimilarPairs(string[] words)
  {
    // Store frequency of each character bitmask seen so far
    Dictionary<int, int> maskCounts = new Dictionary<int, int>();
    // Track total number of similar pairs
    int pairCount = 0;

    // Process each word in the array
    foreach (string word in words)
    {
      // Build a 26-bit mask representing distinct characters in the word
      int charMask = 0;

      // Set the bit corresponding to each character
      foreach (char c in word) charMask |= 1 << (c - 'a');

      // Retrieve count of previous words with the identical character mask
      maskCounts.TryGetValue(charMask, out int existingCount);

      // Each matching previous word forms a new valid pair with the current word
      pairCount += existingCount;
      // Increment frequency for this character mask
      maskCounts[charMask] = existingCount + 1;
    }

    // Return total count of similar pairs
    return pairCount;
  }
}
