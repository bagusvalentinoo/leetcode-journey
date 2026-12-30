/**
 * Problem: 2053. Kth Distinct String in an Array
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Find the kth distinct string in the array
 *
 * @param arr - Input array of strings
 * @param k - 1-based target distinct string index
 *
 * @returns Kth distinct string or empty string if fewer than k exist
 */
const kthDistinct = (arr: string[], k: number): string => {
  // Store whether each string is distinct (true = seen once, false = duplicate)
  const distinct: Map<string, boolean> = new Map()
  // Cache array length for indexed loops
  const n: number = arr.length

  // Mark each string's distinctness in a single pass
  for (let i: number = 0; i < n; i++)
    distinct.set(arr[i], !distinct.has(arr[i]))

  // Early exit if fewer than k unique strings exist
  if (distinct.size < k) return ''

  // Traverse arr in original order to find the kth distinct string
  for (let i: number = 0; i < n; i++) {
    // Decrement k when a distinct string is encountered
    if (distinct.get(arr[i]) && --k === 0) return arr[i]
  }

  // Return empty string if fewer than k distinct strings exist
  return ''
}
