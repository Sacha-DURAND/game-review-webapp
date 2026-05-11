// Fichier : Routes/AuthRoutes.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/db'); 

// 1. INSCRIPTION
// On raccourcit l'URL : '/api/register' devient juste '/register'
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        const newUser = await pool.query(
            'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email',
            [username, email, passwordHash]
        );
        res.status(201).json({ message: "Utilisateur créé avec succès !", user: newUser.rows[0] });
    } catch (err) {
        console.error(err);
        if (err.code === '23505') {
            return res.status(400).json({ error: "Cet email ou ce pseudo est déjà utilisé." });
        }
        res.status(500).json({ error: "Erreur serveur lors de l'inscription." });
    }
});

// 2. CONNEXION
// On raccourcit : '/api/login' devient juste '/login'
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const userQuery = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userQuery.rows.length === 0) return res.status(401).json({ error: "Email ou mot de passe incorrect." });
        
        const user = userQuery.rows[0];
        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) return res.status(401).json({ error: "Email ou mot de passe incorrect." });

        const token = jwt.sign(
            { id: user.id, username: user.username, isAdmin: user.is_admin, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        res.json({ message: "Connexion réussie !", token, username: user.username, isAdmin: user.is_admin, email: user.email });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Erreur serveur lors de la connexion." });
    }
});

module.exports = router;