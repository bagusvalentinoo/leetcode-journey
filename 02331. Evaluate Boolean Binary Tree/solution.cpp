/**
 * Problem: 2331. Evaluate Boolean Binary Tree
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left),
 * right(right) {}
 * };
 */
class Solution {
public:
  bool evaluateTree(TreeNode *root) {
    // Base case: leaf node holds 0 (false) or 1 (true)
    if (root->val < 2)
      return root->val == 1;

    // Non-leaf node with value 2 represents boolean OR
    if (root->val == 2)
      return evaluateTree(root->left) || evaluateTree(root->right);

    // Non-leaf node with value 3 represents boolean AND
    return evaluateTree(root->left) && evaluateTree(root->right);
  }
};
