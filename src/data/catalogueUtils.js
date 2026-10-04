import { catalogueData } from "./catalogueData";

export function getNameById (id) {
  const person = catalogueData.find((actor) => actor.id === id);

  return person ? person.title : id;
}

export function getYearById (id) {
  const movie = catalogueData.find((actor) => actor.id === id);

  return movie ? movie.year : id;
}

export function getCatalogue(type) {
  return catalogueData.filter(
    (item) => item.type === type
  );
}

export function getItemById(id) {
  return catalogueData.find(
    (item) => item.id === id
  );
}

export function getRelatedItems(item) {
  if (item.type === "movie") {
    return {
      director: getItemById(item.director),

      cast: item.cast
        .map((id) => getItemById(id))
        .filter(Boolean)
    };
  }

  return {
    movies: (item.cast || [])
      .map((id) => getItemById(id))
      .filter(Boolean)
  };
}