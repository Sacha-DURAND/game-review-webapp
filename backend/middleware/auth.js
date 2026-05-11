
const jwt = require('jsonwebtoken'); // L'outil pour lire et vérifier les bracelets
require('dotenv').config();



// ==========================================
// MIDDLEWARES (Les Vigiles de sécurité)
// ==========================================

// 1er Vigile : Vérifie si la personne a un bracelet (Token JWT valide)
const authenticateToken = (req, res, next) => {
    // On cherche le bracelet dans l'en-tête de la demande (Authorization)
    const authHeader = req.headers['authorization'];
    
    // Le format normal est "Bearer abcdef12345...", on coupe pour garder juste le code
    const token = authHeader && authHeader.split(' ')[1];

    // Si pas de bracelet du tout -> Dehors ! (Erreur 401)
    if (!token) {
        return res.status(401).json({ error: "Accès refusé. Vous devez être connecté." });
    }

    // On passe le bracelet à la machine de vérification avec notre mot de passe secret
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            // Le bracelet est faux ou périmé -> Dehors ! (Erreur 403)
            return res.status(403).json({ error: "Votre session a expiré ou le token est invalide." });
        }
        
        // Tout est bon ! On accroche les infos du mec (dont son isAdmin) sur la requête
        req.user = user; 
        
        // On lui ouvre la porte pour la suite !
        next(); 
    });
};

// 2ème Vigile (Le Super Vigile) : Vérifie si le mec est Admin
const requireAdmin = (req, res, next) => {
    // On vérifie si la case 'isAdmin' est bien sur 'true'
    if (req.user && req.user.isAdmin === true) {
        // C'est un boss, on le laisse passer
        next(); 
    } else {
        // C'est un utilisateur normal, on bloque !
        return res.status(403).json({ error: "Accès refusé. Réservé aux administrateurs." });
    }
};




module.exports = { authenticateToken, requireAdmin };