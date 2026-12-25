/**
 * Problem: 1791. Find Center of Star Graph
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

func findCenter(edges [][]int) int {
	// Extract endpoints of the first edge
	u, v := edges[0][0], edges[0][1]

	// Center node must appear in both the first and second edges
	if u == edges[1][0] || u == edges[1][1] {
		return u
	}

	// Otherwise the second endpoint of the first edge is the center
	return v
}
