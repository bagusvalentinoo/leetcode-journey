/**
 * Problem: 2437. Number of Valid Clock Times
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func countTime(time string) int {
	// Count valid hour combinations based on the first two characters
	hourChoices := 1

	// Both hour digits are unknown: 00..23 gives 24 choices
	if time[0] == '?' && time[1] == '?' {
		hourChoices = 24
	} else if time[0] == '?' {
		// Only tens digit is unknown: 0-2 if ones <= 3, else 0-1
		if time[1] <= '3' {
			hourChoices = 3
		} else {
			hourChoices = 2
		}
	} else if time[1] == '?' {
		// Only ones digit is unknown: 0-3 if tens is 2, else 0-9
		if time[0] == '2' {
			hourChoices = 4
		} else {
			hourChoices = 10
		}
	}

	// Count independent choices for tens (0-5) and ones (0-9) of minutes
	minuteTensChoices := 1
	if time[3] == '?' {
		minuteTensChoices = 6
	}

	minuteOnesChoices := 1
	if time[4] == '?' {
		minuteOnesChoices = 10
	}

	// Multiply independent hour and minute choices
	return hourChoices * minuteTensChoices * minuteOnesChoices
}
