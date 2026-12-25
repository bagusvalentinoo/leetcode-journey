/**
 * Problem: 1791. Find Center of Star Graph
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  int findCenter(vector<vector<int>> &edges) {
    // Extract endpoints of the first edge
    int u = edges[0][0], v = edges[0][1];

    // Center node must appear in both the first and second edges
    return u == edges[1][0] || u == edges[1][1] ? u : v;
  }
};
