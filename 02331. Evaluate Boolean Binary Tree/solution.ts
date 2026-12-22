/**
 * Problem: 2331. Evaluate Boolean Binary Tree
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
 * Evaluates a full boolean binary tree recursively
 *
 * @param root - Root node of the full binary tree
 *
 * @returns Boolean evaluation result of the root node
 */
const evaluateTree = (root: TreeNode | null): boolean => {
  // Guard against null node
  if (!root) return false

  // Base case: leaf node holds 0 (false) or 1 (true)
  if (root.val < 2) return root.val === 1

  // Non-leaf node with value 2 represents boolean OR
  if (root.val === 2) return evaluateTree(root.left) || evaluateTree(root.right)

  // Non-leaf node with value 3 represents boolean AND
  return evaluateTree(root.left) && evaluateTree(root.right)
}
