export default function MovieCard({ film }) {
    // Affiche une image par défaut si le film n'a pas de poster
    const affiche = film.Poster !== "N/A" 
      ? film.Poster 
      : "https://placeholder.com";
  
    return (
      <div className="movie-card">
        <img src={affiche} alt={film.Title} />
        <div className="movie-info">
          <span className="movie-type">{film.Type} • {film.Year}</span>
          <h3>{film.Title}</h3>
        </div>
      </div>
    );
  }
  