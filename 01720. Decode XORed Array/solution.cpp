/**
 * Problem: 1720. Decode XORed Array
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  vector<int> decode(vector<int> &encoded, int first) {
    // Store encoded array length
    int n = encoded.size();
    // Initialize decoded array with size n + 1
    vector<int> arr(n + 1);

    // Set the first element of the decoded array
    arr[0] = first;

    // Recover each subsequent element using arr[i + 1] = arr[i] ^ encoded[i]
    for (int i = 0; i < n; i++)
      arr[i + 1] = arr[i] ^ encoded[i];

    // Return the decoded original array
    return arr;
  }
};
