import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import './AddReview.css';

function AddReview() {
    // On récupère le paramètre ":gameId" dans l'URL (s'il existe)
    const { gameId } = useParams(); 
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    // Les états du formulaire
    const [games, setGames] = useState([]);
    const [selectedGameId, setSelectedGameId] = useState(gameId || "");
    const [rating, setRating] = useState("");
    const [reviewText, setReviewText] = useState("");
    
    // Les états de statut
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    // 1. On récupère la liste de TOUS les jeux pour remplir le menu déroulant
    useEffect(() => {
        const fetchGames = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/games/bdd');
                const data = await response.json();
                if (response.ok) {
                    setGames(data);
                }
            } catch (err) {
                console.error("Impossible de charger les jeux");
            }
        };
        fetchGames();
    }, []);

    // 2. Si l'URL change (ex: l'utilisateur clique sur le menu alors qu'il était déjà sur la page)
    useEffect(() => {
        setSelectedGameId(gameId || "");
        setError("");
        setSuccess("");
    }, [gameId]);

    // 3. Soumission du formulaire
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        // Petites vérifications de sécurité
        if (!selectedGameId) return setError("Veuillez sélectionner un jeu.");
        if (rating === "" || rating < 0 || rating > 20) return setError("La note doit être entre 0 et 20.");

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/user/addreview', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    game_id: selectedGameId,
                    rating: rating,
                    review_text: reviewText
                })
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Avis publié !");
                // On vide le texte, mais on garde le jeu sélectionné si jamais il veut juste le voir
                setReviewText(""); 
                
                // Optionnel : Rediriger l'utilisateur vers son tableau de bord après 2 secondes
                setTimeout(() => navigate('/user'), 2000);
            } else {
                // S'il a déjà noté ce jeu (erreur de ta contrainte UNIQUE en BDD)
                if (data.error && data.error.includes("duplicate key")) {
                    setError("Vous avez déjà publié un avis pour ce jeu ! Vous pouvez le modifier dans votre catalogue.");
                } else {
                    setError(data.error || "Erreur lors de l'envoi de l'avis.");
                }
            }
        } catch (err) {
            setError("Impossible de joindre le serveur.");
        }
    };

    return (
        <div className="review-container">
            <h1 className="review-title">📝 Rédiger un avis</h1>
            <p className="review-subtitle">Partagez votre expérience avec la communauté.</p>

            {error && <div className="message error">{error}</div>}
            {success && <div className="message success">{success}</div>}

            <form onSubmit={handleSubmit} className="review-form">
                
                {/* SÉLECTION DU JEU */}
                <div className="form-group">
                    <label>Quel jeu souhaitez-vous évaluer ?</label>
                    <select 
                        value={selectedGameId} 
                        onChange={(e) => setSelectedGameId(e.target.value)}
                        required
                        // Si l'ID vient de l'URL, on "bloque" la liste déroulante pour éviter les erreurs
                        disabled={!!gameId} 
                        className={!!gameId ? "input-locked" : ""}
                    >
                        <option value="">-- Sélectionnez un jeu dans la liste --</option>
                        {games.map(game => (
                            <option key={game.id} value={game.id}>
                                {game.title} {game.studio ? `(${game.studio})` : ""}
                            </option>
                        ))}
                    </select>
                    {!!gameId && <small className="hint">Jeu pré-sélectionné depuis le catalogue.</small>}
                </div>

                {/* NOTE SUR 20 */}
                <div className="form-group">
                    <label>Votre note (sur 20) :</label>
                    <input 
                        type="number" 
                        min="0" 
                        max="20"
                        step="0.5" // Permet les demi-points (ex: 15.5)
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        placeholder="Ex: 18"
                        required
                    />
                </div>

                {/* COMMENTAIRE */}
                <div className="form-group">
                    <label>Votre avis détaillé (optionnel) :</label>
                    <textarea 
                        rows="6"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder="Qu'avez-vous pensé de l'histoire, du gameplay, des graphismes... ?"
                    ></textarea>
                </div>

                <button type="submit" className="btn-submit-review">Publier mon avis</button>
            </form>
        </div>
    );
}

export default AddReview;