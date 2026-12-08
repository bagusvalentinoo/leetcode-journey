/**
 * Problem: 2148. Count Elements With Strictly Smaller and Greater Elements
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int CountElements(int[] nums)
  {
    // Initialize minimum and maximum with the first element
    int minVal = nums[0], maxVal = nums[0];

    // Find the global minimum and maximum values in nums
    foreach (int num in nums)
    {
      if (num < minVal) minVal = num;
      if (num > maxVal) maxVal = num;
    }

    // Track count of elements strictly between minVal and maxVal
    int count = 0;

    // Count elements that are strictly greater than minVal and strictly less than maxVal
    foreach (int num in nums) if (num > minVal && num < maxVal) count++;

    // Return total count of qualifying elements
    return count;
  }
}
