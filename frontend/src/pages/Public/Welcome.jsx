import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import DashboardLayout from '../../components/Layout/DashboardLayout';
import './Welcome.css'; // Nouvel import tout propre !

function Welcome() {
    const { user } = useContext(AuthContext);

    return (
        <DashboardLayout user={user}>
            <div className="welcome-wrapper">
                <div className="landing-container">
                    
                    <h1 className="hero-title">
                        Votre collection de jeux vidéo, centralisée.
                    </h1>
                    
                    <p className="hero-subtitle">
                        Connectez-vous pour noter vos jeux préférés, créer votre catalogue personnel 
                        et garder une trace de toutes vos aventures vidéoludiques.
                    </p>

                    <div className="features-grid">
                        <div className="feature-card">
                            <h3>📚 Créez votre catalogue</h3>
                            <p>Ajoutez les jeux auxquels vous avez joué pour ne jamais les oublier.</p>
                        </div>
                        <div className="feature-card">
                            <h3>⭐ Notez vos jeux</h3>
                            <p>Attribuez une note sur 20 pour classer vos chefs-d'œuvre et vos déceptions.</p>
                        </div>
                        <div className="feature-card">
                            <h3>✍️ Donnez votre avis</h3>
                            <p>Écrivez des critiques détaillées pour vous souvenir de ce qui vous a marqué.</p>
                        </div>
                    </div>

                    <Link to="/register" className="cta-button">
                        Commencer maintenant
                    </Link>

                    <p className="login-prompt">
                        Déjà un compte ? <Link to="/login" className="login-link">Se connecter</Link>
                    </p>
                    
                </div>
            </div>
        </DashboardLayout>
    );
}

export default Welcome;