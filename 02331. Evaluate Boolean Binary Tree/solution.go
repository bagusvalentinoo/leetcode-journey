/**
 * Problem: 2331. Evaluate Boolean Binary Tree
 *
 * Difficulty: Easy
 *
 * Language: Golang
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Definition for a binary tree node.
 * type TreeNode struct {
 *     Val int
 *     Left *TreeNode
 *     Right *TreeNode
 * }
 */
func evaluateTree(root *TreeNode) bool {
	// Base case: leaf node holds 0 (false) or 1 (true)
	if root.Val < 2 {
		return root.Val == 1
	}

	// Non-leaf node with value 2 represents boolean OR
	if root.Val == 2 {
		return evaluateTree(root.Left) || evaluateTree(root.Right)
	}

	// Non-leaf node with value 3 represents boolean AND
	return evaluateTree(root.Left) && evaluateTree(root.Right)
}
