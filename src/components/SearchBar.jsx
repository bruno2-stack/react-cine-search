export default function SearchBar({ recherche, setRecherche, onRechercher }) {
    const handleSubmit = (e) => {
      e.preventDefault(); // Empêche la page de se recharger
      onRechercher();
    };
  
    return (
      <form onSubmit={handleSubmit} className="search-bar">
        <input
          type="text"
          placeholder="Rechercher un film (ex: Inception, Matrix, Avatar)..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button type="submit">🔍 Rechercher</button>
      </form>
    );
  }
  