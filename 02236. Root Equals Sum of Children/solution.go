/**
 * Problem: 2236. Root Equals Sum of Children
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
func checkTree(root *TreeNode) bool {
	// Compare root value against the sum of left and right child values
	return root.Val == root.Left.Val+root.Right.Val
}
