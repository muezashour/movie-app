import "../css/moviecard.css";
import { TakeMovieContext } from "../contexts/MovieContext";


function MovieCard({ movie }) {
  const { isInFavorite, addToFavorite, removeFromFavorite } = TakeMovieContext();
  const Favorite = isInFavorite(movie.id);

  function onLike(e) {
    e.preventDefault();
    if (Favorite) {
      removeFromFavorite(movie.id);
    } else {
      addToFavorite(movie);
    }
  }
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
        <div className="movie-overlay">
          <button className="favorite-btn"  onClick={onLike}>
            {Favorite ? "❤️" : "🤍"}
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </div>
  );
}
export default MovieCard;
