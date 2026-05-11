const express = require('express');
const router = express.Router();
const pool = require('../config/db'); 

// On récupère les deux fonctions depuis le même fichier "auth.js"
const { authenticateToken} = require('../middleware/auth');




router.get('/reviews', authenticateToken, async(req,res)=>{
    try{
        const user_id=req.user.id;
        const reviews = await pool.query(`
            SELECT 
                reviews.id, 
                reviews.rating, 
                reviews.review_text, 
                reviews.created_at,
                games.title, 
                games.studio 
            FROM reviews
            JOIN games ON reviews.game_id = games.id
            WHERE reviews.user_id = $1
            ORDER BY reviews.created_at DESC
        `, [user_id]);
        res.json(reviews.rows);
    }catch(err){
        console.error(err);
        res.status(500).json({error: "Erreur lors de la récupération des avis"});
    }
});







// ==========================================
// ROUTE : AJOUTER UN AVIS (USER)
// ==========================================
router.post('/addreview', authenticateToken, async (req, res) => {
    try {
        // 1. Récupération des données envoyées par React
        const { game_id, rating, review_text } = req.body;
        
        // L'ID de l'utilisateur est récupéré de manière sécurisée grâce à ton token
        const user_id = req.user.id; 

        // 2. Vérifications de sécurité côté serveur (Ne jamais faire confiance au frontend seul !)
        if (!game_id || rating === undefined) {
            return res.status(400).json({ error: "Le jeu et la note sont obligatoires." });
        }

        if (rating < 0 || rating > 20) {
            return res.status(400).json({ error: "Triche détectée : La note doit être entre 0 et 20." });
        }

        // 3. Insertion dans la base de données PostgreSQL
        const result = await pool.query(
            `INSERT INTO reviews (user_id, game_id, rating, review_text) 
             VALUES ($1, $2, $3, $4) 
             RETURNING *`,
            [user_id, game_id, rating, review_text]
        );

        // 4. Succès ! On renvoie l'avis tout neuf.
        res.status(201).json(result.rows[0]);

    } catch (err) {
        // Dans PostgreSQL, le code d'erreur '23505' signifie "Violation de contrainte d'unicité"
        if (err.code === '23505') {
            console.log(`L'utilisateur ${req.user.id} a tenté de noter le jeu ${req.body.game_id} deux fois.`);
            // On renvoie le mot clé "duplicate key" que ton frontend React attend pour afficher le bon message !
            return res.status(409).json({ error: "duplicate key" });
        }

        // Si c'est une autre erreur (ex: base de données éteinte)
        console.error("ERREUR SQL CRITIQUE :", err);
        res.status(500).json({ error: "Erreur interne du serveur lors de la publication de l'avis." });
    }
});

module.exports = router;