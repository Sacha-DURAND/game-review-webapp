const express = require('express');
const router = express.Router();
const pool = require('../config/db'); 

// 👇 LA CORRECTION EST ICI 👇
// On récupère les deux fonctions depuis le même fichier "auth.js"
const { authenticateToken, requireAdmin } = require('../middleware/auth');



router.get('/stats', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // On lance 3 requêtes SQL pour compter les éléments
        const gamesResult = await pool.query('SELECT COUNT(*) FROM games');
        const usersResult = await pool.query('SELECT COUNT(*) FROM users');
        const reviewsResult = await pool.query('SELECT COUNT(*) FROM reviews');

        // En SQL, COUNT(*) renvoie du texte (string). On utilise parseInt() pour le transformer en vrai nombre.
        res.json({
            totalGames: parseInt(gamesResult.rows[0].count),
            totalUsers: parseInt(usersResult.rows[0].count),
            totalReviews: parseInt(reviewsResult.rows[0].count)
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la récupération des statistiques." });
    }
});

router.get('/notes', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // On lance 3 requêtes SQL pour compter les éléments
        const notesResult = await pool.query('SELECT * FROM notes ORDER BY is_done ASC, priority DESC');

        //On renvoie les données au format JSON
        res.json(notesResult.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la récupération des notes." });
    }
});

router.post('/addnote', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // 1. On récupère les données envoyées par ton frontend
        const { title, descr, priority } = req.body;

        // 2. Vérification de sécurité (le titre est obligatoire)
        if (!title) {
            return res.status(400).json({ error: "Le titre est obligatoire." });
        }

        // 3. Insertion dans la base de données
        // Le "RETURNING *" à la fin est super pratique : il demande à SQL de nous renvoyer
        // la ligne qu'il vient de créer (avec son tout nouvel ID généré automatiquement !)
        const newNote = await pool.query(
            'INSERT INTO notes (title, descr, priority, is_done) VALUES ($1, $2, $3, false) RETURNING *',
            [title, descr || null, priority || 1] // Si pas de prio, on met 1 par défaut
        );

        const allNotes = await pool.query('SELECT * FROM notes ORDER BY is_done ASC, priority DESC');
        res.json(allNotes.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de l'ajout de la note." });
    }
});
// SUPPRIMER UNE NOTE
router.delete('/notes/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query('DELETE FROM notes WHERE id = $1', [id]);
        res.json({ message: "Note supprimée avec succès" });
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la suppression" });
    }
});
//MODIFIER UNE NOTE 
router.put('/notes/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // 1. On récupère les données envoyées par ton frontend
        const {id} = req.params;
        const { title, descr, priority } = req.body;

        // 2. Vérification de sécurité (le titre est obligatoire)
        if (!title) {
            return res.status(400).json({ error: "Le titre est obligatoire." });
        }

        // 3. Insertion dans la base de données
        const updateNote = await pool.query(
            'UPDATE notes SET title = $1, descr = $2, priority = $3 WHERE id = $4 RETURNING *',
            [title, descr || null, priority || 1, id] // Si pas de prio, on met 1 par défaut
        );

        // 4. On renvoie la nouvelle note au frontend avec le code 201 (Créé)
        // Après ton INSERT ou ton UPDATE réussi :
        const allNotes = await pool.query('SELECT * FROM notes ORDER BY is_done ASC, priority DESC');
        res.json(allNotes.rows);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la modif de la note." });
    }
});

// MARQUER COMME TERMINÉ (Toggle)
router.put('/notes/:id/toggle', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        // On récupère la note actuelle pour inverser son état
        const result = await pool.query(
            'UPDATE notes SET is_done = NOT is_done WHERE id = $1 RETURNING *',
            [id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: "Erreur lors de la mise à jour" });
    }
});
// ÉPINGLER / DÉSÉPINGLER UNE SEULE NOTE À LA FOIS
router.put('/notes/:id/pin', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        // 1. On regarde si cette note est DÉJÀ épinglée
        const check = await pool.query('SELECT is_pinned FROM notes WHERE id = $1', [id]);
        const isCurrentlyPinned = check.rows[0].is_pinned;

        if (isCurrentlyPinned) {
            // Si elle l'est déjà, on la désépingle simplement
            const result = await pool.query('UPDATE notes SET is_pinned = FALSE WHERE id = $1 RETURNING *', [id]);
            res.json(result.rows[0]);
        } else {
            // Sinon (on veut l'épingler) :
            // A. On désépingle TOUTES les notes de la table
            await pool.query('UPDATE notes SET is_pinned = FALSE');
            
            // B. On épingle UNIQUEMENT celle qu'on a ciblée
            const result = await pool.query('UPDATE notes SET is_pinned = TRUE WHERE id = $1 RETURNING *', [id]);
            res.json(result.rows[0]);
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de l'épinglage" });
    }
});

// 1. Récupérer tous les utilisateurs
router.get('/users', authenticateToken, requireAdmin, async (req, res) => {
    try {
        // On ne sélectionne surtout pas le 'password_hash' par sécurité !
        const result = await pool.query('SELECT id, username, email, is_admin FROM users ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la récupération des utilisateurs" });
    }
});

// 2. Supprimer un utilisateur
router.delete('/users/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        // SÉCURITÉ : Empêcher l'admin de se supprimer lui-même par erreur
        if (id == req.user.id) {
            return res.status(403).json({ error: "Vous ne pouvez pas supprimer votre propre compte !" });
        }

        await pool.query('DELETE FROM users WHERE id = $1', [id]);
        res.json({ message: "Utilisateur supprimé avec succès" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la suppression" });
    }
});

// ==========================================
// GESTION DES JEUX (ADMIN)
// ==========================================

// 1. Récupérer tous jeux
router.get('/games', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM games');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la récupération des jeux" });
    }
});
// 1.ajouter un jeu
router.post('/addgame', authenticateToken, requireAdmin, async(req,res)=>{
    try{
        const{title,description,studio,date}= req.body;
        const newGame=await pool.query('INSERT INTO games(title,description,studio,release_date) VALUES ($1,$2,$3,$4) RETURNING *',
            [title,description || null,studio,date]
        );
        res.json(newGame.rows[0]);

    }catch(err){
        console.error(err);
        res.status(500).json({error:"Erreur lors de l'ajout du jeu. "});
    }
})
router.delete('/games/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        

        await pool.query('DELETE FROM games WHERE id = $1', [id]);
        res.json({ message: "Jeu supprimé avec succès" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur lors de la suppression" });
    }
});


module.exports = router;