import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../../../context/AuthContext';
import './Notes.css'; 

function Notes() {
    const { user } = useContext(AuthContext);
    const [notes, setNotes] = useState([]);
    const [error, setError] = useState('');

    const [title, setTitle] = useState('');
    const [descr, setDescr] = useState('');
    const [priority, setPriority] = useState(1);
    const [filter, setFilter] = useState('all'); 

    const [editingId, setEditingId] =useState(null);
    const [confSuppNote, setConfSuppNote]= useState(null);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5000/api/admin/notes', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                const data = await response.json();
                
                if (response.ok) {
                    setNotes(data);
                } else {
                    setError(data.error);
                }
            } catch (err) {
                setError("Impossible de charger les notes");
            }
        };
        fetchNotes();
    }, []);

    const handleAddNote = async (e) => {
        e.preventDefault();
        setError('');

        if(editingId){
                    try {
                    const token = localStorage.getItem('token');
                    const response = await fetch(`http://localhost:5000/api/admin/notes/${editingId}`, {
                        method: 'PUT',
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ title, descr, priority })
                    });
                    const data = await response.json();

                    if (response.ok) {
                        setEditingId(null)
                        setNotes(data);
                        setTitle('');
                        setDescr('');
                        setPriority(1);
                        
                    } else {
                        setError(data.error || "Erreur serveur inconnue");
                    }
                } catch (err) {
                    console.error("VRAIE ERREUR DU FETCH :", err);
                    setError("Crash de la requête : regarde la console du navigateur !");
                }

        }else{
                try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5000/api/admin/addnote', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ title, descr, priority })
                });
                const data = await response.json();

                if (response.ok) {
                    setNotes(data);
                    setTitle('');
                    setDescr('');
                    setPriority(1);
                } else {
                    setError(data.error || "Erreur serveur inconnue");
                }
            } catch (err) {
                console.error("VRAIE ERREUR DU FETCH :", err);
                setError("Crash de la requête : regarde la console du navigateur !");
            }
        }
    };

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/admin/notes/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                setNotes(notes.filter(n => n.id !== id));
            }
        } catch (err) { console.error(err); }
    };
    
    const handleUpdate = (note) => {
        setEditingId(note.id);
        setTitle(note.title);
        setDescr(note.descr || '');
        setPriority(note.priority);
    }
    const clearForm = ()=>{
        if(editingId !== null)
        {
            setEditingId(null);
        }
        setTitle('');
        setDescr('');
        setPriority(1);
    }

    const handleToggleDone = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/admin/notes/${id}/toggle`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const updatedNote = await response.json();
            if (response.ok) {
                setNotes(notes.map(n => n.id === id ? updatedNote : n));
            }
        } catch (err) { console.error(err); }
    };

    // On filtre ET on trie à la chaîne dans une seule variable
    const displayedNotes = notes
        .filter((note) => {
            // 1. D'abord, on filtre
            if (filter === 'todo') return !note.is_done;
            if (filter === 'done') return note.is_done;
            return true; 
        })
        .sort((a, b) => {
            // 2. Ensuite, on trie ce qui reste (Épinglée en premier)
            if (a.is_pinned && !b.is_pinned) return -1;
            if (!a.is_pinned && b.is_pinned) return 1;
            
            // BONUS PRO : Si aucune n'est épinglée (ou les deux), on trie par priorité (1 en haut) !
            return a.priority - b.priority; 
        });
const handleTogglePin = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:5000/api/admin/notes/${id}/pin`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const updatedNote = await response.json();
            
            if (response.ok) {
                // On met à jour l'affichage
                setNotes(notes.map(n => {
                    // C'est la note qu'on vient de toucher : on la remplace par la nouvelle version du serveur
                    if (n.id === id) return updatedNote;
                    
                    // Si la nouvelle note est épinglée, on force TOUTES LES AUTRES à se désépingler dans l'affichage
                    if (updatedNote.is_pinned) {
                        return { ...n, is_pinned: false };
                    }
                    
                    // Sinon, on ne touche à rien
                    return n;
                }));
            }
        } catch (err) { console.error(err); }
    };
    return (
        <div className="notes-container">
            <h1 className="notes-title">📝 Feuille de route</h1>
            <p className="notes-subtitle">
                Liste des modifications et fonctionnalités à implémenter.
            </p>

            {error && <div className="notes-error">{error}</div>}

            <div className="notes-layout">
                
                {/* COLONNE GAUCHE : LE FORMULAIRE */}
                <div className="notes-form-column">
                    <h2 className="form-title">
                    {editingId !== null ? "Modifier la tâche" : "Ajouter une tâche"}
                    </h2>
                    
                    <form onSubmit={handleAddNote} className="note-form">
                        <div>
                            <label className="form-label">Titre :</label>
                            <input 
                                type="text" 
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                className="form-input"
                            />
                        </div>
                        <div>
                            <label className="form-label">Description :</label>
                            <textarea 
                                value={descr}
                                onChange={(e) => setDescr(e.target.value)}
                                rows="3"
                                className="form-input"
                            />
                        </div>
                        <div>
                            <label className="form-label">Priorité :</label>
                            <input 
                                type="number" 
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                                className="form-input"
                            />
                        </div>
                        {/* ON ENVELOPPE LES BOUTONS DANS UNE DIV "form-actions" */}
                        <div className="form-actions">
                            {editingId !== null && (
                                // Ajout de type="button" super important ici !
                                <button type="button" onClick={clearForm} className="form-cancel-btn">
                                    Annuler
                                </button>
                            )}
                            <button type="submit" className="form-submit-btn">
                                {editingId !== null ? "Modifier" : "Ajouter"}
                            </button>
                        </div>

                    </form>
                </div>

                {/* COLONNE DROITE : FILTRES + LISTE */}
                <div className="notes-list-column">
                    
                    {/* LES BOUTONS DE FILTRE */}
                    <div className="notes-filters">
                        <button 
                            onClick={() => setFilter('all')} 
                            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        >
                            Tout voir ({notes.length})
                        </button>
                        <button 
                            onClick={() => setFilter('todo')} 
                            className={`filter-btn ${filter === 'todo' ? 'active' : ''}`}
                        >
                            À faire ({notes.filter(n => !n.is_done).length})
                        </button>
                        <button 
                            onClick={() => setFilter('done')} 
                            className={`filter-btn ${filter === 'done' ? 'active' : ''}`}
                        >
                            Terminées ({notes.filter(n => n.is_done).length})
                        </button>
                    </div>

                    {/* LA LISTE DES NOTES FILTRÉES */}
                    <div className="notes-list">
                        {displayedNotes.length === 0 ? (
                            <div className="empty-notes">
                                Aucune note dans cette catégorie.
                            </div>
                        ) : (
                            displayedNotes.map((note) => (
                               <div key={note.id} className={`note-card ${note.is_done ? 'done' : ''} ${note.is_pinned ? 'pinned' : ''}`}>
                                    
                                    <div className="note-card-content" >
                                        {/* BARRE D'ACTIONS TEXTUELLE */}
                                        <div className="note-actions-header">
                                            <button onClick={() => handleTogglePin(note.id)} className="note-action-text pin" >
                                                {note.is_pinned ? 'désépingler' : 'épingler'}
                                            </button>
                                            <button onClick={() => handleToggleDone(note.id)} className="note-action-text">
                                                {note.is_done ? 'rétablir' : 'terminer'}
                                            </button>
                                            <button onClick={() => handleUpdate(note)} className="note-action-text">modifier</button>
                                            {confSuppNote === note.id ? (
                                                <div style={{ display: 'inline-flex', gap: '5px', alignItems: 'center' }}>
                                                    <span style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: 'bold' }}>Sûr ?</span>
                                                    <button type="button" onClick={() => handleDelete(note.id)} className="note-action-text delete">Oui</button>
                                                    <button type="button" onClick={() => setConfSuppNote(null)} className="note-action-text">Non</button>
                                                </div>
                                            ) : (
                                                <button onClick={() => setConfSuppNote(note.id)} className="note-action-text delete">
                                                    supprimer
                                                </button>
                                            )}
                                            
                                        </div>

                                        <h3 className="note-card-title">{note.title}</h3>
                                        
                                        {note.descr && (
                                            <p className="note-card-desc">{note.descr}</p>
                                        )}
                                        <span className="note-card-priority">
                                            Importance: <strong>{note.priority}</strong>
                                        </span>
                                    </div>

                                    <div className={`status-badge ${note.is_done ? 'done' : 'todo'}`}>
                                        {note.is_done ? 'Terminé' : 'À faire'}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Notes;