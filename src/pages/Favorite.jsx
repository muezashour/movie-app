import "../css/Favorites.css";

import { TakeMovieContext } from "../contexts/MovieContext";
import MovieCard from "../component/moviecard";

function Favorite() {
  const { favorites } = TakeMovieContext();

  if (favorites.length > 0) {
    return (

        <div className="favorites">
            <h2>Your Favorite</h2>
            <div className="movies-grid">
        {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
        ))}
        </div>

        </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>Your favorite is empty</h2>
      <p>
        Start adding movies to your favorite and they will start appear here{" "}
      </p>
    </div>
  );
}
export default Favorite;
