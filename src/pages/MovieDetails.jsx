import { useParams, useNavigate } from "react-router-dom";
import { movies } from "../data";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = movies.find((m) => m.id === Number(id));

  return (
    <div className="container">
      <h2>{movie.name}</h2>
      <img src={movie.image} alt={movie.name} />
      <p>{movie.desc}</p>

      <button onClick={() => navigate("/book")}>Book Seat</button>
    </div>
  );
}

export default MovieDetails;