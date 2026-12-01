/**
 * Problem: 2418. Sort the People
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public string[] SortPeople(string[] names, int[] heights)
  {
    // Store the number of people
    int size = heights.Length;

    // Store each person's original index
    int[] sortedIndices = new int[size];

    // Initialize indices in their original order
    for (int i = 0; i < size; i++)
      sortedIndices[i] = i;

    // Sort indices from tallest to shortest
    Array.Sort(sortedIndices, (firstIndex, secondIndex) => heights[secondIndex].CompareTo(heights[firstIndex]));

    // Store names in sorted height order
    string[] result = new string[size];

    // Map every sorted index to its corresponding name
    for (int i = 0; i < size; i++)
      result[i] = names[sortedIndices[i]];

    // Return names ordered from tallest to shortest
    return result;
  }
}
