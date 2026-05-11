import { useState, useEffect } from 'react';
import './AdminDashboard.css'; // On importe le design !

function AdminDashboard({ user }) {
    // 1. La boîte pour stocker les stats (au début, tout est à zéro)
    const [stats, setStats] = useState({
        totalGames: 0,
        totalUsers: 0,
        totalReviews: 0
    });
    
    // 2. La boîte pour les erreurs
    const [error, setError] = useState('');

    // 3. Le déclencheur qui va chercher les stats au chargement du tableau de bord
    useEffect(() => {
        const fetchStats = async () => {
            try {
                // On récupère le bracelet
                const token = localStorage.getItem('token');

                // On toque à la porte sécurisée du backend
                const response = await fetch('http://localhost:5000/api/admin/stats', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`, // On montre le bracelet !
                        'Content-Type': 'application/json'
                    }
                });

                const data = await response.json();

                if (response.ok) {
                    // On remplit notre boîte avec les vrais chiffres
                    setStats(data);
                } else {
                    setError(data.error);
                }
            } catch (err) {
                setError("Impossible de joindre le serveur pour les statistiques.");
            }
        };

        fetchStats();
    }, []); // Le tableau vide [] veut dire : "Fais-le une seule fois quand la page s'ouvre"

    return (
        <div className="admin-dashboard-container">
            {/* En-tête */}
            <div className="admin-header">
                <div>
                    <h1 className="admin-title">
                        ⚙️ Espace Administrateur
                    </h1>
                    <p className="admin-subtitle">Bienvenue patron, que gérons-nous aujourd'hui ?</p>
                </div>
                <button className="btn-add-game">
                    + Ajouter un nouveau jeu
                </button>
            </div>

            {/* Affichage d'une éventuelle erreur */}
            {error && <div className="admin-error-box">{error}</div>}

            {/* Grille de statistiques avec les VRAIES données */}
            <div className="stats-grid">
                <div className="stat-card">
                    <h3 className="stat-title">Total des Jeux</h3>
                    <p className="stat-value">{stats.totalGames}</p>
                </div>
                <div className="stat-card">
                    <h3 className="stat-title">Utilisateurs Inscrits</h3>
                    <p className="stat-value">{stats.totalUsers}</p>
                </div>
                <div className="stat-card">
                    <h3 className="stat-title">Avis publiés</h3>
                    <p className="stat-value">{stats.totalReviews}</p>
                </div>
            </div>

            {/* Zone de présentation du site */}
            <div className="presentation-box">
                <h2 className="presentation-title"> Gestion du site</h2>
                <ul className="presentation-text" >
                    <li>
                        📊 <strong>Vue d'ensemble :</strong> Consulter les statistiques globales du site.
                    </li>
                    <li>
                        🎮 <strong>Gestion des Jeux :</strong> Ajouter, modifier ou retirer des jeux de la base de données.
                    </li>
                    <li>
                        👥 <strong>Utilisateurs :</strong> Afficher la liste des membres et supprimer des comptes.
                    </li>
                    <li>
                        📝 <strong>Notes (Avis) :</strong> Gérer et modérer les critiques laissées par les joueurs.
                    </li>
                </ul>
            </div>
        </div>
    );
}

export default AdminDashboard;