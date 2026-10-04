// DATA
//import { movies } from "../data/movies"
//import { actors } from "../data/actors"
//import { directors } from "../data/directors"
import { catalogueData } from "../data/catalogueData"

//COMPONENTS + css
import MovieCard from "../components/MovieCard";
import "./moviesCatalogue.css";

function MoviesCatalogue({ type }) {

  //Filter data
  const filteredData = catalogueData.filter(
    (item) => item.type === type
  );

  //old separate version
  //const data = type === 'movie' ? movies : (type === 'actor' ? actors : directors)

  return (

    // HEADER
    <main className="movies-page">
      <header className="movies-page-header">
        <p className="section-label">
          THE FILM ARCHIVE
        </p>
        <h1>{type === 'movie' ? 'Movies' : (type === 'actor' ? 'Actors' : "Directors")}</h1>
        <p>
          {type === 'movie' ? 'Explore films, their stories, performances, memorable scenes and the music that accompanies them.' : (type === 'actor' ? 'Explore actors, their stories, performances, memorable scenes and the character that marked them forever.' : "Explore directors, their films, stories, memorable scenes and the actors they made shine.")}
        </p>
      </header>

      {/* CATALOGUE GRID */}
      <section className="movies-grid">

        {filteredData.map((item) => (

          <MovieCard
            key={item.id}
            data={item}
            type={type}
          />
        ))}
      </section>
    </main>
  );
}

export default MoviesCatalogue;