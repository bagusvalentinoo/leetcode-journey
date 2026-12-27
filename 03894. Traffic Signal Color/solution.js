/**
 * Problem: 3894. Traffic Signal Color
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Determine the traffic signal color based on remaining timer seconds
 *
 * @param {number} timer - Remaining time in seconds on the traffic signal
 *
 * @returns {string} Current state of the signal or "Invalid"
 */
const trafficSignal = (timer) => {
  // Check if timer is 0 for Green signal
  if (timer === 0) return 'Green'
  // Check if timer is 30 for Orange signal
  if (timer === 30) return 'Orange'
  // Check if timer is in (30, 90] for Red signal
  if (timer > 30 && timer <= 90) return 'Red'

  // Return Invalid when no condition matches
  return 'Invalid'
}
