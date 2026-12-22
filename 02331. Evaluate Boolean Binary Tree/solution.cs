/**
 * Problem: 2331. Evaluate Boolean Binary Tree
 *
 * Difficulty: Easy
 *
 * Language: C#
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     public int val;
 *     public TreeNode left;
 *     public TreeNode right;
 *     public TreeNode(int val=0, TreeNode left=null, TreeNode right=null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
public class Solution
{
  public bool EvaluateTree(TreeNode root)
  {
    // Base case: leaf node holds 0 (false) or 1 (true)
    if (root.val < 2) return root.val == 1;

    // Non-leaf node with value 2 represents boolean OR
    if (root.val == 2) return EvaluateTree(root.left) || EvaluateTree(root.right);

    // Non-leaf node with value 3 represents boolean AND
    return EvaluateTree(root.left) && EvaluateTree(root.right);
  }
}
