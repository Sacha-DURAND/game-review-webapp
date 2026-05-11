import { useState, useEffect, useContext } from 'react';
// 1. On importe le contexte pour récupérer l'utilisateur
import { AuthContext } from '../../../context/AuthContext'; 

function UserBoard() { // 2. On enlève le "{ user }" des parenthèses
    
    // 3. On récupère directement l'utilisateur depuis le contexte magique
    const { user } = useContext(AuthContext); 

    const [reviews, setReviews] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchMyReviews = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5000/api/user/reviews', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    setReviews(data);
                } else {
                    setError(data.error);
                }
            } catch (err) {
                setError("Impossible de charger vos avis.");
            }
        };

        fetchMyReviews();
    }, []);

    // 4. SÉCURITÉ : Si React charge cette page une milliseconde avant d'avoir 
    // récupéré le contexte de l'utilisateur, on affiche un petit chargement 
    // pour éviter que ça plante !
    if (!user) {
        return <p>Chargement de votre profil...</p>;
    }

    return (
        <div className="dashboard-container">
            <h2 className="dashboard-header">🎮 Le catalogue de {user.username}</h2>
            
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {reviews.length === 0 && !error && (
                <p>Vous n'avez pas encore noté de jeux. Il est temps de commencer !</p>
            )}

            <div className="games-grid">
                {reviews.map((review) => (
                    <div key={review.id} className="game-card">
                        <div className="game-title">{review.title}</div>
                        <div className="game-studio">{review.studio}</div>
                        <div className="game-rating">⭐ {review.rating} / 20</div>
                        <div className="game-review">"{review.review_text}"</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UserBoard;