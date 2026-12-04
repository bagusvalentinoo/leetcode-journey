/**
 * Problem: 2239. Find Closest Number to Zero
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public int FindClosestNumber(int[] nums)
  {
    // Initialize closest with the first number
    int closest = nums[0];

    // Iterate through each number by index
    for (int i = 0; i < nums.Length; i++)
    {
      // Get the current number
      int num = nums[i];
      // Calculate the absolute value of the current number
      int absNum = Math.Abs(num);
      // Calculate the absolute value of the closest number
      int absClosest = Math.Abs(closest);

      // Update closest if current is closer, or equally close but larger
      if (absNum < absClosest || (absNum == absClosest && num > closest))
        closest = num;
    }

    // Return the closest number found
    return closest;
  }
}
