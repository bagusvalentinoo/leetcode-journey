/**
 * Problem: 1720. Decode XORed Array
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int[] Decode(int[] encoded, int first)
  {
    // Cache encoded array length and allocate result array
    int n = encoded.Length;
    int[] arr = new int[n + 1];

    // Set the first element and track current decoded value
    int current = first;
    arr[0] = current;

    // Recover each subsequent element using current ^= encoded[i]
    for (int i = 0; i < n; i++) arr[i + 1] = current ^= encoded[i];

    // Return the decoded original array
    return arr;
  }
}
