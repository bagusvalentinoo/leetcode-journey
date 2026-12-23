/**
 * Problem: 2437. Number of Valid Clock Times
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Counts the number of valid 24-hour clock times formed by replacing '?' with digits
 *
 * @param time - Clock time string in "hh:mm" format with optional '?'
 *
 * @returns Number of valid clock times
 */
const countTime = (time: string): number => {
  // Count valid hour combinations based on the first two characters
  let hourChoices: number = 1

  // Both hour digits are unknown: 00..23 gives 24 choices
  if (time[0] === '?' && time[1] === '?') hourChoices = 24
  // Only tens digit is unknown: 0-2 if ones <= 3, else 0-1
  else if (time[0] === '?') hourChoices = time[1] <= '3' ? 3 : 2
  // Only ones digit is unknown: 0-3 if tens is 2, else 0-9
  else if (time[1] === '?') hourChoices = time[0] === '2' ? 4 : 10

  // Count independent choices for tens (0-5) and ones (0-9) of minutes
  const minuteTensChoices: number = time[3] === '?' ? 6 : 1
  const minuteOnesChoices: number = time[4] === '?' ? 10 : 1

  // Multiply independent hour and minute choices
  return hourChoices * minuteTensChoices * minuteOnesChoices
}
