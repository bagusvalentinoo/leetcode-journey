/**
 * Problem: 2299. Strong Password Checker II
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func strongPasswordCheckerII(password string) bool {
	// Reject passwords shorter than minimum length
	if len(password) < 8 {
		return false
	}

	// Track required character categories
	hasLower, hasUpper, hasDigit, hasSpecial := false, false, false, false

	// Allowed special characters defined by problem
	specialChars := "!@#$%^&*()-+"

	// Scan characters to verify categories and adjacent uniqueness
	for i := 0; i < len(password); i++ {
		// Reject adjacent identical characters
		if i > 0 && password[i] == password[i-1] {
			return false
		}

		ch := password[i]

		// Classify current character into required categories
		if ch >= 'a' && ch <= 'z' {
			hasLower = true
		} else if ch >= 'A' && ch <= 'Z' {
			hasUpper = true
		} else if ch >= '0' && ch <= '9' {
			hasDigit = true
		} else if strings.IndexByte(specialChars, ch) != -1 {
			hasSpecial = true
		}
	}

	// Return true only when all four character categories are present
	return hasLower && hasUpper && hasDigit && hasSpecial
}
