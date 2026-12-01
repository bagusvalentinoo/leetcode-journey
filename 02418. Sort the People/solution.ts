/**
 * Problem: 2418. Sort the People
 *
 * Difficulty: Easy
 *
 * Language: TypeScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Sort names by their corresponding heights in descending order
 *
 * @param names - Names of the people
 * @param heights - Distinct heights of the people
 *
 * @returns Names ordered from tallest to shortest
 */
const sortPeople = (names: string[], heights: number[]): string[] => {
  // Store every person's original index
  const indices: number[] = names.map((_, index: number): number => index)

  // Sort indices from tallest to shortest
  indices.sort(
    (firstIndex: number, secondIndex: number): number =>
      heights[secondIndex] - heights[firstIndex]
  )

  // Map sorted indices to their corresponding names
  const sortedNames: string[] = indices.map(
    (index: number): string => names[index]
  )

  // Return names ordered from tallest to shortest
  return sortedNames
}
