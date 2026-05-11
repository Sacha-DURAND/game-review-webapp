import { useState, useEffect, Fragment, useRef } from "react";
import "./Jeux.css";

function Jeux() {
  const topRef = useRef(null);
  const [jeux, setJeux] = useState([]);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [studio, setStudio] = useState("");
  const [date, setDate] = useState("");

  // État pour savoir quel jeu est "déroulé" pour afficher ses actions
  const [optionsId, setOptionsId] = useState("");
  const [editingId, setEditingId]=useState("");


  
  const [confDeleteId, setConfDeleteId] = useState(null);
  useEffect(() => {
    const fetchJeux = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/admin/games", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (response.ok) {
          setJeux(data);
        } else {
          setError(data.error);
        }
      } catch (err) {
        console.error(err);
        setError("Erreur de connexion au serveur");
      }
    };
    fetchJeux();
  }, []);

  const handleAddGame = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/admin/addgame", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, studio, date }),
      });
      const data = await response.json();

      if (response.ok) {
        setJeux([...jeux, data]);
        setTitle("");
        setDescription("");
        setStudio("");
        setDate("");
      } else {
        console.error("Erreur renvoyée par le Backend :", data);
        setError(data.error || "Erreur inconnue");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:5000/api/admin/games/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.ok) {
        setJeux(jeux.filter((n) => n.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };
  const handleUpdate = (jeu)=>{
    setEditingId(jeu.id);
    setTitle(jeu.title);
    setDescription(jeu.description || "");
    setStudio(jeu.studio);
    const dateObj = new Date(jeu.release_date);
    const formatPourInput = dateObj.toISOString().split('T')[0]; 
    setDate(formatPourInput);
    if (topRef.current) {
        topRef.current.scrollIntoView({ behavior: 'smooth' }); // 'smooth' pour un effet de glissement sympa
    }
  }

  // Fonction pour ouvrir/fermer le menu d'actions d'un jeu
  const handleToggleActions = (id) => {
    if (optionsId === id) {
      setOptionsId(""); // Si c'est déjà ouvert, on referme
    } else {
      setOptionsId(id); // Sinon on ouvre pour ce jeu
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Inconnue";
    const date = new Date(dateString);
    return date.toLocaleDateString("fr-FR");
  };

  return (
    <div className="jeux-admin-container">
      <div ref={topRef}></div>
      <h1 className="admin-page-title">🎮 Gestion des Jeux</h1>
      <p className="admin-page-subtitle">
        Ajoutez de nouveaux jeux et consultez votre base de données.
      </p>

      {error && <p className="error-message">{error}</p>}

      {/* GRILLE DES FORMULAIRES */}
      <div className="forms-grid">
        {/* BLOC 1 : Ajout Manuel */}
        <div className="form-card">
          <h2 className="card-title">📝 Ajouter Un Jeu </h2>
          <form onSubmit={handleAddGame} className="admin-form">
            <div className="input-group">
              <label>Titre :</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <label>Description :</label>
              {/* On remplace <input> par <textarea> */}
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4" /* Hauteur de départ (4 lignes) */
              />
            </div>
            <div className="input-group">
              <label>Studio :</label>
              <input
                type="text"
                value={studio}
                onChange={(e) => setStudio(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>Date de sortie :</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary">
              Ajouter le jeu
            </button>
          </form>
        </div>

        {/* BLOC 2 : Ajout API (Futur) */}
        <div className="form-card igdb-card">
          <h2 className="card-title">🚀 Ajout Rapide (IGDB)</h2>
          <div className="igdb-placeholder">
            <p>Pour permettre d'ajouter un jeu avec l'API IGDB.</p>
            <div className="fake-search-bar">Rechercher un jeu sur IGDB...</div>
            <button className="btn-secondary" disabled>
              Bientôt disponible
            </button>
          </div>
        </div>
      </div>

      {/* TABLEAU DES JEUX */}
      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th >ID</th>
              <th >Titre</th>
              <th >Description</th>
              <th >Studio</th>
              <th >Sortie</th>
              <th >+</th>
            </tr>
          </thead>
          <tbody>
            {jeux.map((jeu) => (
              <Fragment key={jeu.id}>
                {/* Ligne Principale du jeu */}
                <tr className={optionsId === jeu.id ? "row-active" : ""}>
                  <td className="col-id">#{jeu.id}</td>
                  <td className="col-bold">{jeu.title}</td>
                  <td className="col-desc" title={jeu.description}>
                    {jeu.description || "Aucune description"}
                  </td>
                  <td>{jeu.studio || "-"}</td>
                  <td>{formatDate(jeu.release_date)}</td>
                  <td >
                    <button
                      onClick={() => handleToggleActions(jeu.id)}
                      className="btn-manage"
                    >
                      {optionsId === jeu.id ? "Fermer" : "Gérer"}
                    </button>
                  </td>
                </tr>

                {/* NOUVEAU : La ligne qui se déroule EN DESSOUS si on clique sur Gérer */}
                {optionsId === jeu.id && (
                  <tr className="actions-row">
                    <td colSpan="6">
                      <div className="actions-bar">
                        <span className="actions-label">Options :</span>
                        <button onClick={()=> handleUpdate(jeu)} className="btn-action edit"> Modifier</button>
                        <button className="btn-action image">
                          {" "}
                          Gérer l'image
                        </button>
                        {confDeleteId === jeu.id ? (
                          <div className="delete-confirm-box">
                            <span className="confirm-text">Sûr ?</span>
                            <button
                              className="btn-confirm-yes"
                              onClick={() => handleDelete(jeu.id)}
                            >
                              Oui
                            </button>
                            <button
                              className="btn-confirm-no"
                              onClick={() => setConfDeleteId(null)}
                            >
                              Non
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setConfDeleteId(jeu.id)}
                            className="btn-action delete"
                          >
                            Supprimer
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
            {jeux.length === 0 && !error && (
              <tr>
                <td colSpan="6" className="empty-state">
                  Aucun jeu n'est encore enregistré dans la base.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Jeux;
