// Fonction de recherche par ID

export const Search = (tableau, id) => {
  return tableau.find(element => element.id === id);
};
