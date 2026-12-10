export default function MovieModal({ film, chargement, onFermer }) {
  if (!film && !chargement) return null;

  return (
    <div className="modal-overlay" onClick={onFermer}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onFermer}>✖</button>

        {chargement ? (
          <p className="status-msg">Chargement des détails...</p>
        ) : (
          <div className="modal-body">
            <img 
              src={film.Poster !== "N/A" ? film.Poster : "https://placehold.co"} 
              alt={film.Title} 
            />
            <div className="modal-details">
              <h2>{film.Title} <span>({film.Year})</span></h2>
              
              {/* La note, la durée et le genre s'affichent toujours, et le badge s'ajoute si >= 8 */}
              <p className="modal-meta">
                {"⭐"} <strong>{film.imdbRating}/10</strong>
                {Number(film.imdbRating) >= 8 && " (Chef-d'œuvre !)"} • {"⏱️"} {film.Runtime} • {"🎭"} {film.Genre}
              </p>

              <p className="modal-plot">{film.Plot}</p>

              {/* Réalisateur affiché une seule fois, uniquement s'il est connu */}
              {film.Director !== "N/A" && (
                <p><strong>Réalisateur : </strong>{film.Director}</p>
              )}

              <p><strong>Acteurs : </strong>{film.Actors}</p>
              <p><strong>Pays : </strong>{film.Country}</p>

              {film.Language !== "N/A" && (
                <p><strong>Langue : </strong>{film.Language}</p>
              )}

              {film.Awards !== "N/A" ? (
                <p><strong>Récompenses : </strong>{film.Awards}</p>
              ) : (
                <p><strong>Récompenses : </strong>Aucune récompense connue</p>
              )}

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
