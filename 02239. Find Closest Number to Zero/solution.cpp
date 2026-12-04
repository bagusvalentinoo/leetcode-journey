/**
 * Problem: 2239. Find Closest Number to Zero
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

int findClosestNumber(const std::vector<int> &nums) {
  // Initialize closest with the first number
  int closest = nums[0];

  // Iterate through each number by index
  for (std::size_t i = 0; i < nums.size(); i++) {
    // Get the current number
    int num = nums[i];
    // Calculate the absolute value of the current number
    int absNum = std::abs(num);
    // Calculate the absolute value of the closest number
    int absClosest = std::abs(closest);

    // Update closest if current is closer, or equally close but larger
    if (absNum < absClosest || (absNum == absClosest && num > closest))
      closest = num;
  }

  // Return the closest number found
  return closest;
}
