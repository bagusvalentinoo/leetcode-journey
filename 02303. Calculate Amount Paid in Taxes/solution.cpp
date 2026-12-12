/**
 * Problem: 2303. Calculate Amount Paid in Taxes
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  double calculateTax(vector<vector<int>> &brackets, int income) {
    // Track accumulated tax and previous bracket upper bound
    double totalTax = 0;
    int prevUpper = 0;

    // Iterate through each tax bracket in ascending order
    for (const auto &bracket : brackets) {
      // Stop once remaining income is exhausted
      if (income <= prevUpper)
        break;

      // Extract bracket bounds and compute taxable amount
      int upper = bracket[0], percent = bracket[1];
      int taxable = min(income, upper) - prevUpper;

      // Add tax for this bracket and advance previous upper bound
      totalTax += taxable * percent / 100.0;
      prevUpper = upper;
    }

    // Return total tax owed
    return totalTax;
  }
};
