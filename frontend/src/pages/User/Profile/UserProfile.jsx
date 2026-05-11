import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import './UserProfile.css';

function UserProfile() {
    // 1. On récupère l'utilisateur connecté
    const { user } = useContext(AuthContext);

    // 2. Les états pour le formulaire (pré-remplis avec les infos du user)
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    
    // États pour les messages de succès ou d'erreur
    const [message, setMessage] = useState({ type: '', text: '' });

    // On met à jour les champs dès que l'utilisateur est chargé
    useEffect(() => {
        if (user) {
            setUsername(user.username || '');
            setEmail(user.email || '');
        }
    }, [user]);

    // 3. Fonction pour mettre à jour le profil (Préparée pour ton futur backend)
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:5000/api/users/profile', {
                method: 'PUT', // Méthode PUT souvent utilisée pour les mises à jour
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, email })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage({ type: 'success', text: 'Votre profil a été mis à jour avec succès !' });
                // Idéalement, il faudrait aussi mettre à jour ton AuthContext ici
            } else {
                setMessage({ type: 'error', text: data.error || "Erreur lors de la mise à jour." });
            }
        } catch (err) {
            setMessage({ type: 'error', text: "Impossible de joindre le serveur." });
        }
    };

    // 4. Sécurité anti-crash
    if (!user) return <p className="loading-text">Chargement de votre profil...</p>;

    return (
        <div className="profile-container">
            <h1 className="profile-title">👤 Mon Profil</h1>
            <p className="profile-subtitle">Gérez vos informations personnelles et les paramètres de votre compte.</p>

            {/* Affichage des messages */}
            {message.text && (
                <div className={`message-box ${message.type}`}>
                    {message.text}
                </div>
            )}

            <div className="profile-grid">
                
                {/* CARTE 1 : INFORMATIONS PERSONNELLES */}
                <div className="profile-card">
                    <h2 className="card-header">Informations Personnelles</h2>
                    
                    <form onSubmit={handleUpdateProfile} className="profile-form">
                        <div className="form-group">
                            <label>Nom d'utilisateur</label>
                            <input 
                                type="text" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                required 
                            />
                        </div>

                        <div className="form-group">
                            <label>Adresse E-mail</label>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>

                        <button type="submit" className="btn-save">
                            Enregistrer les modifications
                        </button>
                    </form>
                </div>

                <div className="profile-card danger-zone">
                    <h2 className="card-header text-red">Supprimer mon compte</h2>
                    <p className="danger-description">
                        Une fois que vous supprimez votre compte, il n'y a pas de retour en arrière possible. Soyez certain de votre choix. Tous vos avis seront également supprimés.
                    </p>
                    <button 
                        className="btn-danger"
                        
                    >
                        Oui je comprends et souhaite poursuivre
                    </button>
                </div>

            </div>
        </div>
    );
}

export default UserProfile;