/**
 * Problem: 1791. Find Center of Star Graph
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the center node of a valid star graph
 *
 * @param {number[][]} edges - Edges of the star graph
 *
 * @returns {number} Center node label
 */
const findCenter = (edges) => {
  // Extract endpoints of the first edge
  const [u, v] = edges[0]
  // Extract endpoints of the second edge
  const [a, b] = edges[1]

  // Center node must appear in both edges
  return u === a || u === b ? u : v
}
