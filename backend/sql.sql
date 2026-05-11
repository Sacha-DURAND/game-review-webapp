DROP SCHEMA IF EXISTS game_reviews_db CASCADE;
CREATE SCHEMA game_reviews_db;
SET search_path TO game_reviews_db;

-- 1. La table des utilisateurs (inchangée, elle était parfaite)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    is_admin BOOLEAN DEFAULT false
);

-- 2. La table des jeux (modifiée)
-- On a retiré le 'rating' global et ajouté le studio et la date


CREATE TABLE games (
    id SERIAL PRIMARY KEY,
    igdb_id INTEGER UNIQUE, 
    title VARCHAR(255) NOT NULL,
    description TEXT,
    studio VARCHAR(255),
    release_date DATE,
    genres VARCHAR(255),
    platforms VARCHAR(255),
    igdb_rating DECIMAL(5,2),
    -- NOUVEAU : On l'appelle cover_filename (ou local_cover)
    -- On y stockera juste le nom du fichier, ex: "350392.jpg"
    cover_filename VARCHAR(255) 
);

-- 3. La NOUVELLE table des avis (Le pont)
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    rating DECIMAL(3,1) CHECK (rating >= 0 AND rating <= 20), -- La note sur 20
    review_text TEXT, -- Le commentaire de l'utilisateur
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Cette règle empêche un utilisateur de spammer plusieurs avis sur le même jeu
    UNIQUE(user_id, game_id) 
);

CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    descr TEXT,
    is_done BOOLEAN DEFAULT false,
    priority INT,
    is_pinned BOOLEAN DEFAULT FALSE;
)

-- ==========================================
-- INSERTION DES DONNÉES DE TEST
-- ==========================================

INSERT INTO games 
(igdb_id, title, description, studio, release_date, genres, platforms, igdb_rating, cover_filename) 
VALUES 
(119133, 'Elden Ring', 'Chef-d''œuvre du dark fantasy en monde ouvert.', 'FromSoftware', '2022-02-25', 'RPG, Adventure', 'PC, PS4, PS5, Xbox One, Xbox Series', 93.50, '119133.jpg'),
(1877, 'Cyberpunk 2077', 'Jeu de rôle dystopique en vue subjective.', 'CD Projekt RED', '2020-12-10', 'RPG, Shooter', 'PC, PS4, PS5, Xbox One, Xbox Series', 85.00, '1877.jpg'),
(9730, 'Hollow Knight', 'Jeu d action-aventure de type metroidvania.', 'Team Cherry', '2017-02-24', 'Platform, Adventure, Indie', 'PC, Switch, PS4, Xbox One', 90.20, '9730.jpg'),
(1942, 'The Witcher 3: Wild Hunt', 'RPG en monde ouvert basé sur la dark fantasy.', 'CD Projekt RED', '2015-05-19', 'RPG, Adventure', 'PC, PS4, PS5, Xbox One, Switch', 95.80, '1942.jpg'),
(25076, 'Red Dead Redemption 2', 'Aventure en monde ouvert dans le Far West.', 'Rockstar Games', '2018-10-26', 'Adventure, Shooter', 'PC, PS4, Xbox One', 96.10, '25076.jpg'),
(112044, 'Sekiro: Shadows Die Twice', 'Jeu d action exigeant dans le Japon féodal.', 'FromSoftware', '2019-03-22', 'Adventure, RPG', 'PC, PS4, Xbox One', 90.00, '112044.jpg'),
(11133, 'Dark Souls III', 'RPG d action difficile dans un univers sombre.', 'FromSoftware', '2016-04-12', 'RPG, Adventure', 'PC, PS4, Xbox One', 89.50, '11133.jpg'),
(19560, 'God of War', 'Aventure mythologique centrée sur Kratos.', 'Santa Monica Studio', '2018-04-20', 'Adventure, Hack and slash', 'PC, PS4', 94.30, '19560.jpg'),
(7346, 'The Legend of Zelda: Breath of the Wild', 'Exploration en monde ouvert dans Hyrule.', 'Nintendo', '2017-03-03', 'Adventure, RPG', 'Switch, Wii U', 97.00, '7346.jpg'),
(121, 'Minecraft', 'Jeu sandbox de construction et survie.', 'Mojang', '2011-11-18', 'Simulator, Adventure, Indie', 'PC, Console, Mobile', 92.40, '121.jpg'),
(1020, 'Grand Theft Auto V', 'Action en monde ouvert avec narration multiple.', 'Rockstar Games', '2013-09-17', 'Shooter, Adventure', 'PC, Console', 95.00, '1020.jpg'),
(17000, 'Stardew Valley', 'Simulation de ferme relaxante.', 'ConcernedApe', '2016-02-26', 'Simulator, RPG, Indie', 'PC, Console, Mobile', 91.50, '17000.jpg'),
(111469, 'Hades', 'Rogue-like dynamique inspiré de la mythologie grecque.', 'Supergiant Games', '2020-09-17', 'Indie, RPG, Hack and slash', 'PC, Console', 93.80, '111469.jpg'),
(26226, 'Celeste', 'Plateforme exigeant avec narration émotionnelle.', 'Matt Makes Games', '2018-01-25', 'Platform, Indie', 'PC, Console', 93.00, '26226.jpg'),
(103281, 'DOOM Eternal', 'FPS rapide et brutal contre des démons.', 'id Software', '2020-03-20', 'Shooter', 'PC, Console', 89.90, '103281.jpg'),
(19564, 'Death Stranding', 'Expérience narrative et exploration unique.', 'Kojima Productions', '2019-11-08', 'Adventure, RPG', 'PC, PS4, PS5', 86.40, '19564.jpg'),
(19686, 'Resident Evil 2', 'Survival horror remake moderne.', 'Capcom', '2019-01-25', 'Shooter, Adventure', 'PC, PS4, Xbox One', 91.00, '19686.jpg'),
(119171, 'Baldur''s Gate 3', 'RPG stratégique basé sur Donjons et Dragons.', 'Larian Studios', '2023-08-03', 'RPG, Strategy', 'PC, PS5, Xbox Series', 96.50, '119171.jpg');

INSERT INTO reviews (user_id, game_id, rating, review_text) 
VALUES 
(2, 1, 19.5, 'Une direction artistique incroyable et un gameplay exigeant. Mon jeu préféré de ces dernières années !'),
(2, 2, 17.0, 'Malgré un lancement compliqué, l''univers est fou, l''histoire très prenante et visuellement c''est une claque.'),
(2, 3, 18.5, 'Une véritable pépite indépendante. L''ambiance est mélancolique à souhait et les musiques sont divines.');


INSERT INTO notes (title, descr, is_done, priority) VALUES
('Connecter l''API RAWG pour récupérer les jaquettes', NULL, false, 1),
('Créer le système de notation avec les étoiles', NULL, false, 2),
('Régler le design de la page d''accueil', NULL, true, 1),
('Faire fonctionner le bouton de recherche', '- avec des requêtes insensibles à la casse comme pour PilluleDLE', false, 1),
('Faire l''interface visiteur', NULL, false, 1),
('Terminer l''onglet notes qui n''est pas du tout fonctionnel', '- lorsqu''on se déconnecte depuis notes elle s''affiche toujours. - pouvoir ajouter une note directement depuis le site', false, 1),
('Ajouter des options de filtres', 'prix, popularité, téléchargements, etc.', false, 1),
('Faire la gestion des users depuis l''admin', NULL, false, 1),
('Rajouter des jeux pour l''admin', NULL, false, 1),
('Noter des jeux pour l''user', NULL, false, 1),
('POURQUOI YA TOUJOURS DU CSS DANS LES .JSX ????', NULL, false, 1),
('La side bar ne va pas lorsque je suis dans notes', 'Ça m''affiche comme si j''étais toujours dans vue d''ensemble', false, 1);