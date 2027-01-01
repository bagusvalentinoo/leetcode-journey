/**
 * Problem: 2236. Root Equals Sum of Children
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * Checks whether the root node value equals the sum of its two children
 *
 * @param {TreeNode} root - Root node of the 3-node binary tree
 *
 * @returns {boolean} True if root value equals left + right values, false otherwise
 */
const checkTree = (root) =>
  // Compare root value against the sum of left and right child values
  root.val === root.left.val + root.right.val
