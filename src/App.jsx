import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import './App.css';

// 👇 Mettez uniquement votre clé à 8 caractères entre les guillemets (ex: "78a9b2c1")
const MA_CLE = "1bdbdb13";

export default function App() {
  const [recherche, setRecherche] = useState("Batman");
  const [films, setFilms] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");

  const chercherFilms = async (titre) => {
    if (!titre.trim()) return;
    
    setChargement(true);
    setErreur("");

    try {
      // Construction propre de l'adresse de l'API avec votre clé et le titre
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
              <MovieCard key={film.imdbID} film={film} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
