/**
 * Problem: 1720. Decode XORed Array
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Decodes the original array from its XOR-encoded form and first element
 *
 * @param encoded - XOR-encoded array of length n - 1
 * @param first - First element of the original array
 *
 * @returns Decoded original array
 */
const decode = (encoded: number[], first: number): number[] => {
  // Initialize decoded array with size encoded.length + 1
  const arr: number[] = new Array(encoded.length + 1)

  // Set the first element of the decoded array
  arr[0] = first

  // Recover each subsequent element using arr[i + 1] = arr[i] ^ encoded[i]
  for (let i: number = 0; i < encoded.length; i++)
    arr[i + 1] = arr[i] ^ encoded[i]

  // Return the decoded original array
  return arr
}
