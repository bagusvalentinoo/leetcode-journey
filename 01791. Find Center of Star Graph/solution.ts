/**
 * Problem: 1791. Find Center of Star Graph
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the center node of a valid star graph
 *
 * @param edges - Edges of the star graph
 *
 * @returns Center node label
 */
const findCenter = (edges: number[][]): number => {
  // Extract endpoints of the first edge
  const [u, v]: number[] = edges[0]
  // Extract endpoints of the second edge
  const [a, b]: number[] = edges[1]

  // Center node must appear in both edges
  return u === a || u === b ? u : v
}
