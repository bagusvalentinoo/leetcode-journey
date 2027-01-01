/**
 * Problem: 2236. Root Equals Sum of Children
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     val: number
 *     left: TreeNode | null
 *     right: TreeNode | null
 *     constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.left = (left===undefined ? null : left)
 *         this.right = (right===undefined ? null : right)
 *     }
 * }
 */
/**
 * Checks whether the root node value equals the sum of its two children
 *
 * @param root - Root node of the 3-node binary tree
 *
 * @returns True if root value equals left + right values, false otherwise
 */
const checkTree = (root: TreeNode | null): boolean => {
  // Guard against missing root or child nodes
  if (!root || !root.left || !root.right) return false

  // Compare root value against the sum of left and right child values
  return root.val === root.left.val + root.right.val
}
