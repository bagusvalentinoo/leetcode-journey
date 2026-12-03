/**
 * Problem: 2129. Capitalize the Title
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

public class Solution
{
  public string CapitalizeTitle(string title)
  {
    // The title is at most 100 characters, so the buffer fits on the stack
    System.Span<char> result = stackalloc char[title.Length];
    const int caseOffset = 'a' - 'A';

    // Copy each character once, checking word length only at word starts
    for (int i = 0; i < title.Length; i++)
    {
      char letter = title[i];
      if (letter != ' ')
      {
        // A word has at least three letters if neither of the next two positions ends it
        bool capitalize = (i == 0 || title[i - 1] == ' ') &&
                          i + 2 < title.Length && title[i + 1] != ' ' && title[i + 2] != ' ';

        // The input contains only English letters and spaces
        if (capitalize && letter >= 'a' && letter <= 'z') letter = (char)(letter - caseOffset);
        else if (!capitalize && letter >= 'A' && letter <= 'Z') letter = (char)(letter + caseOffset);
      }

      result[i] = letter;
    }

    // Allocate only the final title
    return new string(result);
  }
}
