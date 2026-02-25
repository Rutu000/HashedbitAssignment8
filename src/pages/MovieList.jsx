import { movies } from "../data";
import { Link } from "react-router-dom";

function MovieList() {
  return (
    <div className="container">
      <h1>Movie List</h1>

      <div className="grid">
        {movies.map((movie) => (
          <div className="card" key={movie.id}>
            <img src={movie.image} alt={movie.name} />
            <h3>{movie.name}</h3>
            <Link to={`/movie/${movie.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;