// ===============================
// Exercice 1 : findLongestWord
// ===============================

const findLongestWord = (words) => {
  // Décomposition
  let [...tab] = words;

  // map : créer tableau d'objets
  let mapped = tab.map(word => ({
    mot: word,
    longueur: word.length
  }));

  // reduce : trouver le plus long
  let longest = mapped.reduce((max, current) => {
    return current.longueur > max.longueur ? current : max;
  });

  return longest;
};

// Test
const words = ["react", "javascript", "node", "frontend"];
console.log("Exercice 1 :", findLongestWord(words));


// ===============================
// Exercice 2 : Compter occurrences
// ===============================

const countOccurrences = (array) => {
  return array
    .flat()
    .reduce((acc, value) => {
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {});
};

// Test
const input2 = [
  ["a", "b", "c"],
  ["c", "d", "f"],
  ["d", "f","g"]
];

console.log("Exercice 2 :", countOccurrences(input2));


// ===============================
// Exercice 3 : Total des notes
// ===============================

const calculateTotal = (notes) => {
  return notes
    .map(note => (note < 50 ? note + 15 : note))
    .filter(note => note > 50)
    .reduce((sum, note) => sum + note, 0);
};

// Test
const notes = [30, 45, 60, 80, 25, 55];

console.log("Exercice 3 :", calculateTotal(notes));


// ===============================
// Exercice 4 : Tableau Tab + IDs
// ===============================

// Variable globale pour ID
let lastId = 0;

// Tableau d’objets
const Tab = [
  {
    id: ++lastId,
    name: "Baba",
    marks: 23
  },
  {
    id: ++lastId,
    name: "John",
    marks: 45
  }
  ,
  {
    id: ++lastId,
    name: "Wick",
    marks: 75
  }
];

// Ajouter avec push
Tab.push({
  id: ++lastId,
  name: "Amir",
  age: 25
});

// Ajouter avec unshift
Tab.unshift({
  id: ++lastId,
  name: "Nour",
  age: 20
});

console.log("Tableau Tab :", Tab);


// ===============================
// Import de Search
// ===============================

import { Search } from "./fonction.js";

// Test recherche
const result = Search(Tab, 2);

console.log("Recherche ID = 2 :", result);
