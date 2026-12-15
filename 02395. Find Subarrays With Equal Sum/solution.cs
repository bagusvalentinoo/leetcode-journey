/**
 * Problem: 2395. Find Subarrays With Equal Sum
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public bool FindSubarrays(int[] nums)
  {
    // Track sums of length-2 subarrays seen so far
    HashSet<int> seenSums = new HashSet<int>();

    // Iterate through all possible starting indices of length-2 subarrays
    for (int i = 0; i < nums.Length - 1; i++)
    {
      // Compute sum of the current length-2 subarray
      int currentSum = nums[i] + nums[i + 1];

      // Return true immediately if this sum was already encountered
      if (!seenSums.Add(currentSum)) return true;
    }

    // No duplicate length-2 subarray sums found
    return false;
  }
}
