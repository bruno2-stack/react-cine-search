export default function MovieModal({ film, chargement, onFermer }) {
    // Si aucun film n'est sélectionné et qu'il n'y a pas de chargement, on n'affiche rien
    if (!film && !chargement) return null;
  
    return (
      // Le fond sombre autour de la fenêtre (cliquer dessus ferme la modale)
      <div className="modal-overlay" onClick={onFermer}>
        {/* e.stopPropagation() empêche de fermer la fenêtre quand on clique à l'intérieur */}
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
                <p className="modal-meta">
                  ⭐ <strong>{film.imdbRating}/10</strong> • ⏱️ {film.Runtime} • 🎭 {film.Genre}
                </p>
                <p className="modal-plot">{film.Plot}</p>
                <p><strong>Réalisateur :</strong> {film.Director}</p>
                <p><strong>Acteurs :</strong> {film.Actors}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
  