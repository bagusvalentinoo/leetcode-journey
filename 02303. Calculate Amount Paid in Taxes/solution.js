/**
 * Problem: 2303. Calculate Amount Paid in Taxes
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Calculate total tax paid across progressive tax brackets
 *
 * @param {number[][]} brackets - Sorted [upper, percent] tax brackets
 * @param {number} income - Total earned income
 *
 * @returns {number} Total tax amount owed
 */
const calculateTax = (brackets, income) => {
  // Track accumulated tax and previous bracket upper bound
  let totalTax = 0,
    prevUpper = 0

  // Iterate through each tax bracket in ascending order
  for (const [upper, percent] of brackets) {
    // Stop once remaining income is exhausted
    if (income <= prevUpper) break

    // Compute taxable income falling within current bracket
    const taxable = Math.min(income, upper) - prevUpper

    // Add tax for this bracket and advance previous upper bound
    totalTax += (taxable * percent) / 100
    prevUpper = upper
  }

  // Return total tax owed
  return totalTax
}
