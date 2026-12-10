export default function MovieCard({ film, onChoisirFilm }) {
  const affiche = film.Poster !== "N/A" 
    ? film.Poster 
    : "https://placehold.co";

  return (
    <div className="movie-card" onClick={() => onChoisirFilm(film.imdbID)}>
      <img src={affiche} alt={film.Title} />
      <div className="movie-info">
        <span className="movie-type">{film.Type} • {film.Year}</span>
        <h3>{film.Title}</h3>
      </div>
    </div>
  );
}
