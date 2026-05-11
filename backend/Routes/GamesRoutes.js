// Fichier : Routes/GameRoutes.js
const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// On raccourcit : '/api/games' devient juste '/'
router.get('/bdd', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM games');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// ROUTE POUR RÉCUPÉRER LES JEUX DEPUIS IGDB
router.get('/igdb', async (req, res) => {
    try {
        // 1. Demander un jeton d'accès (Token) à Twitch
        const tokenResponse = await fetch(`https://id.twitch.tv/oauth2/token?client_id=${process.env.IGDB_CLIENT_ID}&client_secret=${process.env.IGDB_CLIENT_SECRET}&grant_type=client_credentials`, {
            method: 'POST'
        });
        const tokenData = await tokenResponse.json();
        const accessToken = tokenData.access_token;

        // 2. Interroger IGDB avec ce jeton
        // IGDB utilise un langage spécial pour les requêtes. Ici, on demande : nom, image, date, note, avec une limite de 10 jeux.
        const igdbQuery = `
            fields *, 
            cover.url, 
            genres.name, 
            platforms.name, 
            involved_companies.company.name, 
            involved_companies.developer; 
            limit 3;
        `;

        const igdbResponse = await fetch('https://api.igdb.com/v4/games', {
            method: 'POST', // IGDB exige toujours la méthode POST
            headers: {
                'Client-ID': process.env.IGDB_CLIENT_ID,
                'Authorization': `Bearer ${accessToken}`,
                'Accept': 'application/json'
            },
            body: igdbQuery
        });

        const gamesData = await igdbResponse.json();

        // 3. On renvoie les données à ton React !
        res.json(gamesData);

    } catch (err) {
        console.error("Erreur IGDB:", err);
        res.status(500).json({ error: "Impossible de récupérer les jeux" });
    }
});

module.exports = router;