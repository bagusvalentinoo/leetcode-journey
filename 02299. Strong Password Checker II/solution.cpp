/**
 * Problem: 2299. Strong Password Checker II
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  bool strongPasswordCheckerII(string password) {
    // Reject passwords shorter than minimum length
    if (password.size() < 8)
      return false;

    // Track required character categories
    bool hasLower = false, hasUpper = false, hasDigit = false,
         hasSpecial = false;

    // Allowed special characters defined by problem
    const string specialChars = "!@#$%^&*()-+";

    // Scan characters to verify categories and adjacent uniqueness
    for (size_t i = 0; i < password.size(); i++) {
      // Reject adjacent identical characters
      if (i > 0 && password[i] == password[i - 1])
        return false;

      char ch = password[i];

      // Classify current character into required categories
      if (ch >= 'a' && ch <= 'z')
        hasLower = true;
      else if (ch >= 'A' && ch <= 'Z')
        hasUpper = true;
      else if (ch >= '0' && ch <= '9')
        hasDigit = true;
      else if (specialChars.find(ch) != string::npos)
        hasSpecial = true;
    }

    // Return true only when all four character categories are present
    return hasLower && hasUpper && hasDigit && hasSpecial;
  }
};
