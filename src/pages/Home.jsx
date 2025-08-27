import MovieCard from "../component/moviecard";

import { useState, useEffect } from "react";
import "../css/home.css";
import { getPopularMovies, serachMovies } from "../services/api";

function Home() {
  const [searchQuery, setsearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPuplarMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.error(err);

        setError("Failed to load popular movies.");
      } finally {
        setLoading(false);
      }
    };

    loadPuplarMovies();
  }, []);

  const handelSerach =  async(e) => {
    e.preventDefault();
    if (searchQuery.trim() === "") return;
    if (loading) return;
    setLoading(true);


    try {
      const searchResult = await serachMovies(searchQuery);
      setMovies(searchResult);
      setError(null);

    } catch (err) {
      console.error(err);
      setError("Failed to load search movies.");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="Home">
      <form onSubmit={handelSerach} className="search-from">
        <input
          type="text"
          placeholder="search movie"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setsearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Serach
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}
export default Home;
