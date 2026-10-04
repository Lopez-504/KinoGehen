import { useState } from "react";
import { Link } from "react-router-dom";

//COMPONENTS + css
import CardCover from "./CardCover";
import "./movieCard.css";

//DATA
import { getRelatedItems, getNameById, getYearById } from "../data/catalogueUtils";

function MovieCard({ data, type }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const isMovie = type === "movie";
  const isDirector = type === "director";

  const related = getRelatedItems(data);

  const destination = `/${type === "movie" ? "movies" : type === "director" ? "directors" : "actors"}/${data.id}`;

  const flipCard = () => {
    setIsFlipped((prev) => !prev);
  };

  return (
    <article
      className={`movie-card ${isFlipped ? "flipped" : ""}`}
    >
      <div className="movie-card-inner">

        {/* =========================
            FRONT
        ========================= */}

        <div className="movie-card-front">

          <CardCover data={data} />

          <div className="movie-card-front-info">
            <h2>{data.title}</h2>

            <span>
              {data.year}
            </span>
          </div>

          <button
            className="movie-card-flip-area"
            onClick={flipCard}
            aria-label={`Show information about ${data.title}`}
          >
          </button>

        </div>

        {/* =========================
            BACK
        ========================= */}

        <div 
          className="movie-card-back"
          style={{ background: `linear-gradient(to right,
                    rgba(240, 239, 239, 0.9),
                    rgba(239, 238, 237, 0.87),
                    rgba(236, 234, 234, 0.88)),
                    url(${data.cover})`,
                    backgroundSize: `cover`,
                    backgroundPosition: `center`}}
        >

          <span className="movie-card-year">
            {data.year}
          </span>
          <h2>{data.title}</h2>
          <p className="movie-card-director">
            {(type === 'movie') ? "Directed by " : "Origin: "} 
            {getNameById(data.director)}
          </p>

          <p className="movie-card-description">
            {data.description}
          </p>

          <div className="movie-card-cast">
            <h3>{(type === 'movie') ? "- Cast -" : "- Movies -"}</h3>
            <ul>
              {data.cast.slice(0, 14).map((actorMovie) => (
                <li key={actorMovie}>
                  {getNameById(actorMovie)}
                  {(type === 'movie') ? "" : ` (${getYearById(actorMovie)})`}
                </li>
              ))}
            </ul>

          </div>

          {/* Go to movie/actor/director */}      
          <div className="movie-card-actions">
            <Link
              to={`/movies/${data.id}`}
              className="movie-card-button" 
            >
              Explore {(type === 'actor') ? "actor" : "film!"}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;