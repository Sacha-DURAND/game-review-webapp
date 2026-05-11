import { useState, useEffect } from "react";
import "./UsersManagement.css"; // <-- On importe le CSS ici !

function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  // Remplace ou ajoute ceci en haut de ton composant
  const [confDeleteId, setConfDeleteId] = useState(null);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/admin/users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await response.json();

        if (response.ok) {
          setUsers(data);
        } else {
          setError(data.error);
        }
      } catch (err) {
        console.error(err);
        setError("Erreur de connexion au serveur");
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (id) => {


    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:5000/api/admin/users/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.ok) {
        setUsers(users.filter((user) => user.id !== id));
      } else {
        const data = await response.json();
        alert(data.error || "Erreur lors de la suppression");
      }
    } catch (err) {
      console.error(err);
      alert("Impossible de joindre le serveur");
    }
  };

  return (
    <div className="users-management-wrapper">
      <h1 className="users-page-title">👥 Gestion des Utilisateurs</h1>
      <p className="users-page-subtitle">
        Gérez les comptes inscrits sur GameReviews.
      </p>

      {error && <p className="error-message">{error}</p>}

      <div className="table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th >Pseudo</th>
              <th >Email</th>
              <th>Rôle</th>
              <th className="text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="col-id">#{user.id}</td>
                <td className="col-pseudo">{user.username}</td>
                <td>{user.email}</td>
                <td>
                  {user.is_admin ? (
                    <span className="badge badge-admin">Admin</span>
                  ) : (
                    <span className="badge badge-member">Membre</span>
                  )}
                </td>
                <td className="text-right">
                  {/* LOGIQUE DE CONFIRMATION DYNAMIQUE */}
                  {confDeleteId === user.id ? (
                    <div className="delete-confirm-box">
                      <span className="confirm-text">Sûr ?</span>
                      <button
                        className="btn-confirm-yes"
                        onClick={() => handleDelete(user.id)}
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
                      onClick={() => setConfDeleteId(user.id)}
                      className="btn-delete"
                    >
                      Supprimer
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersManagement;
