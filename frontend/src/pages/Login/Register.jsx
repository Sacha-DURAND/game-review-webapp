import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css'; // <-- On importe le MÊME fichier CSS

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await response.json();

            if (response.ok) {
                navigate('/login')
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError("Erreur lors de la création de compte")
        }
    };

    return (
        <>
            <Link to="/admin" className="acceuil-link"> ← Game Reviews</Link>
            <div className="auth-container">
                <h2 className="auth-title">Créer un compte</h2>
                
                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div>
                        <label className="auth-label">Pseudo</label>
                        <input 
                            type="text" 
                            value={username} 
                            onChange={(e)=> setUsername(e.target.value)}
                            required 
                            className="auth-input"
                        /> 
                    </div>
                    
                    <div>
                        <label className="auth-label">Email</label>
                        <input 
                            type="email" 
                            value={email} 
                            onChange={(e)=> setEmail(e.target.value)}
                            required 
                            className="auth-input"
                        /> 
                    </div>

                    <div>
                        <label className="auth-label">Mot de passe</label>
                        <input 
                            type="password" 
                            value={password} 
                            onChange={(e)=> setPassword(e.target.value)}
                            required 
                            className="auth-input"
                        /> 
                    </div>

                    <button type="submit" className="auth-button">
                        S'inscrire
                    </button>
                </form>

                <div className="auth-link-container">
                    <Link to="/login" className="auth-link">
                        Déjà un compte ? <span className="auth-link-highlight">Se connecter</span>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Register;