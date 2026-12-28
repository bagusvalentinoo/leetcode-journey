/**
 * Problem: 2299. Strong Password Checker II
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Checks whether a password satisfies all strong password criteria
 *
 * @param {string} password - Candidate password string
 *
 * @returns {boolean} True if password is strong, otherwise false
 */
const strongPasswordCheckerII = (password) => {
  // Reject passwords shorter than minimum length
  if (password.length < 8) return false

  // Track required character categories
  let hasLower = false,
    hasUpper = false,
    hasDigit = false,
    hasSpecial = false

  // Allowed special characters defined by problem
  const specialChars = '!@#$%^&*()-+'

  // Scan characters to verify categories and adjacent uniqueness
  for (let i = 0; i < password.length; i++) {
    // Reject adjacent identical characters
    if (i > 0 && password[i] === password[i - 1]) return false

    const ch = password[i]

    // Classify current character into required categories
    if (ch >= 'a' && ch <= 'z') hasLower = true
    else if (ch >= 'A' && ch <= 'Z') hasUpper = true
    else if (ch >= '0' && ch <= '9') hasDigit = true
    else if (specialChars.includes(ch)) hasSpecial = true
  }

  // Return true only when all four character categories are present
  return hasLower && hasUpper && hasDigit && hasSpecial
}
