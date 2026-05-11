import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./GameCatalog.css"; 

function GameCatalog() {
  const [igdbGames, setIgdbGames] = useState([]);
  const [igdbError, setIgdbError] = useState("");

  const [localGames, setLocalGames] = useState([]);
  const [localError, setLocalError] = useState("");

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // APPEL API 1 : TES JEUX LOCAUX
  useEffect(() => {
    const fetchLocalGames = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/games/bdd");
        const data = await response.json();
        if (response.ok) setLocalGames(data);
        else setLocalError("Erreur lors de la récupération de votre catalogue.");
      } catch (err) {
        setLocalError("Impossible de joindre le serveur local.");
      }
    };
    fetchLocalGames();
  }, []);

  // APPEL API 2 : IGDB
  useEffect(() => {
    const fetchIgdbGames = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/games/igdb");
        const data = await response.json();

        if (response.ok) {
          setIgdbGames(data);
        } else {
          setIgdbError(data.error);
        }
      } catch (err) {
        console.error(err);
        setIgdbError("Le backend IGDB ne répond pas");
      }
    };
    fetchIgdbGames();
  }, []);

  const getImageUrl = (url) =>
    url
      ? `https:${url.replace("t_thumb", "t_cover_big")}`
      : "https://via.placeholder.com/264x374?text=Pas+d+image";

  // LOGIQUE DU BOUTON D'ACTION AVEC MÉMOIRE
  const handleRateClick = (gameId) => {
    if (!user) {
      localStorage.setItem('pendingGameId', gameId);
      navigate("/welcome"); 
    } else {
      navigate(`/user/review/${gameId}`); 
    }
  };
  const handleGameCard = (gameId) =>{
    navigate(`/game/${gameId}`);
  }

  return (
    <div className="catalog-container">
      {/* ==========================================
          SECTION 1 : VITRINE IGDB 
      ========================================== */}
      <div>
        <h1 className="section-title">🔥 Tendances du moment (IGDB)</h1>
        <p className="section-subtitle">Les jeux populaires récupérés en direct sur IGDB.</p>

        {igdbError && <p className="error-box">{igdbError}</p>}

        <div className="igdb-grid">
          {igdbGames.length > 0 ? (
            igdbGames.map((game) => (
              <div key={game.id} className="igdb-card">
                <img
                  src={getImageUrl(game.cover?.url)}
                  alt={game.name}
                  className="igdb-image"
                />
                <h3 className="igdb-title">{game.name}</h3>
                {game.total_rating && (
                  <p className="igdb-rating">
                    Note : {Math.round(game.total_rating)}/100
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="loading-text">Chargement des jeux IGDB...</p>
          )}
        </div>
      </div>

      <hr className="catalog-divider" />

      {/* ==========================================
          SECTION 2 : LE CATALOGUE LOCAL
      ========================================== */}
      <h2 className="section-title">Notre Catalogue</h2>
      
      {/* 👇 L'ancien style inline a été remplacé par l'ajout de la classe local-subtitle 👇 */}
      <p className="section-subtitle local-subtitle">
        Découvrez et notez les jeux présents dans notre base de données.
      </p>

      {localError && <p className="error-box">{localError}</p>}

      <div className="local-grid">
        {localGames.map((game) => (
          <div key={game.id} className="local-card">
            <div className="local-image-placeholder"></div>
            <div className="local-title">{game.title}</div>
            <div className="local-studio">{game.studio}</div>

            <button
              onClick={() => handleRateClick(game.id)}
              className="btn-rate"
            >
              ⭐ Donner mon avis
            </button>
            <button
              onClick={() => handleGameCard(game.id)}
              className="btn-rate"
            >
              Plus dinfos
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GameCatalog;