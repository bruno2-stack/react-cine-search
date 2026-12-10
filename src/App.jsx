import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import MovieModal from './components/MovieModal';
import './App.css';

// 👇 Remettez votre clé à 8 caractères ici
const MA_CLE = "1bdbdb13";

export default function App() {
  const [recherche, setRecherche] = useState("");
  const [films, setFilms] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  // Nouveaux états pour la fenêtre de détails
  const [filmSelectionne, setFilmSelectionne] = useState(null);
  const [chargementDetails, setChargementDetails] = useState(false);

  const chercherFilms = async (titre) => {
    if (!titre.trim()) return;
    
    setChargement(true);
    setErreur("");

    try {
      const domaine = "https://omdbapi.com";
      const urlComplete = `${domaine}?apikey=${MA_CLE}&s=${encodeURIComponent(titre)}`;

      const reponse = await fetch(urlComplete);
      const data = await reponse.json();

      if (data.Response === "True") {
        setFilms(data.Search);
      } else {
        setFilms([]);
        setErreur(data.Error || "Aucun film trouvé pour cette recherche.");
      }
    } catch (err) {
      setErreur("Erreur de connexion à l'API.");
    } finally {
      setChargement(false);
    }
  };

  // Nouvelle fonction pour récupérer les détails complets d'un film via son ID (&i=...)
  const chargerDetailsFilm = async (imdbID) => {
    setChargementDetails(true);
    setFilmSelectionne(null);

    try {
      const domaine = "https://omdbapi.com";
      const urlDetails = `${domaine}?apikey=${MA_CLE}&i=${imdbID}&plot=full`;

      const reponse = await fetch(urlDetails);
      const data = await reponse.json();

      if (data.Response === "True") {
        setFilmSelectionne(data);
      }
    } catch (err) {
      console.error("Erreur lors du chargement des détails", err);
    } finally {
      setChargementDetails(false);
    }
  };

  useEffect(() => {
    chercherFilms("Batman");
  }, []);

  return (
    <div className="app">
      <header>
        <h1>🎬 CinéSearch</h1>
        <SearchBar 
          recherche={recherche} 
          setRecherche={setRecherche} 
          onRechercher={() => chercherFilms(recherche)} 
        />
      </header>

      <main>
        {chargement && <p className="status-msg">Chargement des films...</p>}
        {erreur && <p className="status-msg">{erreur}</p>}

        {!chargement && !erreur && (
          <div className="movies-grid">
            {films.map((film) => (
              <MovieCard 
                key={film.imdbID} 
                film={film} 
                onChoisirFilm={chargerDetailsFilm} 
              />
            ))}
          </div>
        )}
      </main>

      {/* Affichage de la fenêtre de détails si un film est cliqué */}
      <MovieModal 
        film={filmSelectionne} 
        chargement={chargementDetails}
        onFermer={() => setFilmSelectionne(null)} 
      />
    </div>
  );
}
