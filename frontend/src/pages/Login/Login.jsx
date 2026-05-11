import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './Login.css'; // <-- On importe le fichier CSS

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                login(data.token, data.username, data.isAdmin, data.email);
                navigate('/');
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError("Impossible de joindre le serveur.");
        }
    };

    return (
        <>
            <Link to="/" className="acceuil-link"> ← Game Reviews</Link>
        <div className="auth-container">
            <h2 className="auth-title">Connexion</h2>
            
            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
                <div>
                    <label className="auth-label">Email</label>
                    <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        className="auth-input"
                    />
                </div>
                <div>
                    <label className="auth-label">Mot de passe</label>
                    <input 
                        type="password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        className="auth-input"
                    />
                </div>
                <button type="submit" className="auth-button">
                    Se connecter
                </button>
                
                <div className="auth-link-container">
                    <Link to="/register" className="auth-link">
                        Pas de compte ? <span className="auth-link-highlight">Créer un compte</span>
                    </Link>
                </div>
            </form>
        </div>
        </>
    );
}

export default Login;