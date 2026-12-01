/**
 * Problem: 2418. Sort the People
 *
 * Difficulty: Easy
 *
 * Language: C++
 *
 * Performance: Runtime - 0 ms (Beats 100%)
 */

class Solution {
public:
  vector<string> sortPeople(vector<string> &names, vector<int> &heights) {
    // Store each height with its corresponding name index
    vector<pair<int, int>> people;
    const int numberOfPeople = heights.size();

    // Add every person as a height and index pair
    for (int i = 0; i < numberOfPeople; i++) {
      pair<int, int> person = {heights[i], i};
      people.push_back(person);
    }

    // Sort pairs from tallest to shortest
    sort(people.rbegin(), people.rend());

    // Store names in descending height order
    vector<string> sortedPeople;

    // Add each name using its sorted original index
    for (int i = 0; i < numberOfPeople; i++)
      sortedPeople.push_back(names[people[i].second]);

    // Return names ordered from tallest to shortest
    return sortedPeople;
  }
};
