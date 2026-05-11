import { createContext, useState, useEffect } from 'react';

// 1. On crée le contexte (le "moule" global)
export const AuthContext = createContext();

// 2. On crée le "Provider" (le gestionnaire qui va envelopper notre app)
// Dans ton AuthContext.jsx

export const AuthProvider = ({ children }) => {
    // 1. On essaie de récupérer l'utilisateur stocké (s'il existe)
    const savedUser = JSON.parse(localStorage.getItem('user'));
    
    // 2. On initialise le state avec ce qu'on a trouvé (ou null)
    const [user, setUser] = useState(savedUser || null);

    const login = (token, username, isAdmin, email) => {
        const userData = { username, isAdmin, email };
        
        localStorage.setItem('token', token);
        // On transforme l'objet en texte pour le stocker dans le coffre-fort
        localStorage.setItem('user', JSON.stringify(userData));
        
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};