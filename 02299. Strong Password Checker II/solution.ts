/**
 * Problem: 2299. Strong Password Checker II
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Checks whether a password satisfies all strong password criteria
 *
 * @param password - Candidate password string
 *
 * @returns True if password is strong, otherwise false
 */
const strongPasswordCheckerII = (password: string): boolean => {
  // Reject passwords shorter than minimum length
  if (password.length < 8) return false

  // Track required character categories
  let hasLower: boolean = false,
    hasUpper: boolean = false,
    hasDigit: boolean = false,
    hasSpecial: boolean = false

  // Allowed special characters defined by problem
  const specialChars: string = '!@#$%^&*()-+'

  // Scan characters to verify categories and adjacent uniqueness
  for (let i: number = 0; i < password.length; i++) {
    // Reject adjacent identical characters
    if (i > 0 && password[i] === password[i - 1]) return false

    const ch: string = password[i]

    // Classify current character into required categories
    if (ch >= 'a' && ch <= 'z') hasLower = true
    else if (ch >= 'A' && ch <= 'Z') hasUpper = true
    else if (ch >= '0' && ch <= '9') hasDigit = true
    else if (specialChars.includes(ch)) hasSpecial = true
  }

  // Return true only when all four character categories are present
  return hasLower && hasUpper && hasDigit && hasSpecial
}
