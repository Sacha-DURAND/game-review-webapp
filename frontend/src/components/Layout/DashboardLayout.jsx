import { useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import './DashboardLayout.css';

function DashboardLayout({ children, user }) {
    const { logout } = useContext(AuthContext);

    // Fonction pour gérer la classe active proprement
    const getNavClass = ({ isActive }) => isActive ? "nav-item active" : "nav-item";

    return (
        <div className="dashboard-layout">
            
            {/* ==========================================
                1. LA SIDEBAR 
            ========================================== */}
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <Link to="/" className="logo-link"><h2>🎮 GameReviews</h2></Link>
                </div>
                
                <nav className="sidebar-nav">
                    {/* CONDITION 1 : VISITEUR (Non connecté) */}
                    {!user ? (
                        <>
                            <div className="nav-section">DÉCOUVRIR</div>
                            <NavLink to="/" end className={getNavClass}>🏠 Home</NavLink>
                            <NavLink to="/welcome" className={getNavClass}>Rejoindre Game Reviews</NavLink>
                        </>
                    ) : user.isAdmin ? (
                        /* CONDITION 2 : ADMIN */
                        <>
                            <div className="nav-section">ADMINISTRATION</div>
                            <NavLink to="/" end className={getNavClass}>🏠 Home</NavLink>
                            <NavLink to="/admin" end className={getNavClass}>📊 Vue d'ensemble</NavLink>
                            <NavLink to="/admin/jeux" className={getNavClass}>🎮 Gestion des Jeux</NavLink>
                            <NavLink to="/admin/users" className={getNavClass}>👥 Utilisateurs</NavLink>
                            <NavLink to="/admin/notes" className={getNavClass}>📝 Notes</NavLink>
                        </>
                    ) : (
                        /* CONDITION 3 : JOUEUR NORMAL */
                        <>
                            <div className="nav-section">MON ESPACE</div>
                            <NavLink to="/" end className={getNavClass}>🏠 Home</NavLink>
                            <NavLink to="/user" end className={getNavClass}>📚 Mon Catalogue</NavLink>
                            <NavLink to="/user/review" className={getNavClass}>✍️ Ajouter un avis</NavLink>
                            <NavLink to="/user/profile" className={getNavClass}>⚙️ Mon Profil</NavLink>
                        </>
                    )}
                </nav>
            </aside>

            {/* ==========================================
                2. LA PARTIE DROITE (Topbar + Contenu)
            ========================================== */}
            <div className="main-wrapper">
                
                <header className="topbar">
                    {/* BARRE DE RECHERCHE */}
                    <div className="topbar-search">
                        {user && user.isAdmin ? (
                            <div className="admin-badge">👑 Mode Administrateur</div>
                        ) : (
                            <input type="text" placeholder="Rechercher des jeux..." />
                        )}
                    </div>

                    {/* BOUTONS DE DROITE */}
                    <div className="topbar-user">
                        {!user ? (
                            /* Si non connecté : Boutons Login / Sign Up */
                            <div className="auth-buttons">
                                <Link to="/login" className="btn-login">LOG IN</Link>
                                <Link to="/register" className="btn-signup">SIGN UP</Link>
                            </div>
                        ) : (
                            /* Si connecté : Pseudo + Déconnexion */
                            <>
                                <span>Bonjour, <strong>{user.username}</strong></span>
                                <button onClick={logout} className="logout-btn">Se déconnecter</button>
                            </>
                        )}
                    </div>
                </header>

                <main className="content-area">
                    {/* On enveloppe les pages pour qu'elles repoussent le footer vers le bas */}
                    <div className="page-content">
                        {children}
                    </div>

                    {/* 2. ON AFFICHE LE FOOTER TOUT EN BAS */}
                    <footer className="footer">
                        <div className="footer-content">
                            <p>&copy; {new Date().getFullYear()} GameReviews. Tous droits réservés.</p>
                            <div className="footer-links">
                                <a href="#">Mentions légales</a>
                                <a href="#">Contact</a>
                            </div>
                        </div>
                    </footer>
                </main>
                
            </div>
        </div>
    );
}

export default DashboardLayout;