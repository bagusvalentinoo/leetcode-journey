/**
 * Problem: 2418. Sort the People
 *
 * Difficulty: Easy
 *
 * Language: JavaScript
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

/**
 * Sort names by their corresponding heights in descending order
 *
 * @param {string[]} names - Names of the people
 * @param {number[]} heights - Distinct heights of the people
 *
 * @returns {string[]} Names ordered from tallest to shortest
 */
const sortPeople = (names, heights) => {
  // Pair each name with its corresponding height
  const people = names.map((name, index) => ({
    name: name,
    height: heights[index]
  }))

  // Sort people from tallest to shortest
  people.sort((firstPerson, secondPerson) => secondPerson.height - firstPerson.height)

  // Return the names in sorted height order
  return people.map((person) => person.name)
}
