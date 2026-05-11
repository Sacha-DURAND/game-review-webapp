const express = require('express');

const cors = require('cors');
const bcrypt = require('bcrypt'); // Le hachoir à mot de passe
const jwt = require('jsonwebtoken'); // La machine à bracelets (Tokens)
require('dotenv').config();

const adminRoutes = require('./Routes/AdminRoutes');
const authRoutes = require('./Routes/AuthRoutes');
const gameRoutes = require('./Routes/GamesRoutes');
const userRoutes = require('./Routes/UserRoutes');

const app = express();
app.use(cors());
app.use(express.json());




// Si l'URL commence par /api, on gère login et register
app.use('/api', authRoutes); 

// Si l'URL commence par /api/games, on l'envoie dans GameRoutes
app.use('/api/games', gameRoutes); 

// Si l'URL commence par /api/admin, on l'envoie dans AdminRoutes
app.use('/api/admin', adminRoutes);

app.use('/api/user', userRoutes);





// ==========================================
// LANCEMENT DU SERVEUR
// ==========================================
app.listen(process.env.PORT, () => {
    console.log(`Serveur sur http://localhost:${process.env.PORT}`);
});