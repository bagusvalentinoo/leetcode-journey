/**
 * Problem: 2129. Capitalize the Title
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  string capitalizeTitle(string title) {
    // Track the start of each word while traversing the title
    int wordStart = 0;

    // Normalize each word after reaching its end
    for (int i = 0; i <= title.size(); i++) {
      if (i == title.size() || title[i] == ' ') {
        // Convert every letter in the current word to lowercase
        for (int j = wordStart; j < i; j++)
          title[j] = tolower(title[j]);

        // Capitalize the first letter of words longer than two characters
        if (i - wordStart > 2)
          title[wordStart] = toupper(title[wordStart]);

        // Start processing the next word after the space
        wordStart = i + 1;
      }
    }

    // Return the normalized title
    return title;
  }
};
