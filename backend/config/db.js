// backend/config/db.js
const { Pool } = require('pg');
require('dotenv').config(); // Si tu utilises un fichier .env pour tes mots de passe

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// Force Node à regarder dans ton schéma 'game_reviews_db'
pool.on('connect', (client) => {
    client.query('SET search_path TO game_reviews_db, public');
});


// L'étape super importante : on exporte le pool pour que les autres fichiers puissent s'en servir !
module.exports = pool;