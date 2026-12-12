/**
 * Problem: 2303. Calculate Amount Paid in Taxes
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Calculate total tax paid across progressive tax brackets
 *
 * @param brackets - Sorted [upper, percent] tax brackets
 * @param income - Total earned income
 *
 * @returns Total tax amount owed
 */
const calculateTax = (brackets: number[][], income: number): number => {
  // Track accumulated tax and previous bracket upper bound
  let totalTax: number = 0,
    prevUpper: number = 0

  // Iterate through each tax bracket in ascending order
  for (const [upper, percent] of brackets) {
    // Stop once remaining income is exhausted
    if (income <= prevUpper) break

    // Compute taxable income falling within current bracket
    const taxable: number = Math.min(income, upper) - prevUpper

    // Add tax for this bracket and advance previous upper bound
    totalTax += (taxable * percent) / 100
    prevUpper = upper
  }

  // Return total tax owed
  return totalTax
}
