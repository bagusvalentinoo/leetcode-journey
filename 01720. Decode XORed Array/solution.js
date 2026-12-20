/**
 * Problem: 1720. Decode XORed Array
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Decodes the original array from its XOR-encoded form and first element
 *
 * @param {number[]} encoded - XOR-encoded array of length n - 1
 * @param {number} first - First element of the original array
 *
 * @returns {number[]} Decoded original array
 */
const decode = (encoded, first) => {
  // Initialize decoded array with size encoded.length + 1
  const arr = new Array(encoded.length + 1)

  // Set the first element of the decoded array
  arr[0] = first

  // Recover each subsequent element using arr[i + 1] = arr[i] ^ encoded[i]
  for (let i = 0; i < encoded.length; i++) arr[i + 1] = arr[i] ^ encoded[i]

  // Return the decoded original array
  return arr
}
