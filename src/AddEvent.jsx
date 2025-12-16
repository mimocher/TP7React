import React, { useState } from 'react';

export default function AddEvent(props) {
  const [titre, setTitre] = useState("");
  const [date, setDate] = useState("");
  const [lieu, setLieu] = useState("");
  const [type, setType] = useState("Tous");
  const [description, setDescription] = useState("");


  const handleAjouter = () => {
    if (titre && date && lieu && type ) {
      const nvevene = {
        id: Date.now(),
        title: titre,
        date: date,
        location: lieu,
        type: type,
        description: description
      };
      props.setEvents([...props.events, nvevene]);

      setTitre("");
      setDate("");
      setLieu("");
      setType("Tous");
      setDescription("");
      props.setShowForm(false);
    }
  };
  if (!props.showForm) return null;  

  return (
    <div style={styles.cnt}>
      <h3 style={styles.title}>Nouvel evenement</h3>
      
      <input
        type="text"
        placeholder="Titre"
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        style={styles.input}
      />
      
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={styles.input}
      />
      
      <input
        type="text"
        placeholder="Lieu"
        value={lieu}
        onChange={(e) => setLieu(e.target.value)}
        style={styles.input}
      />
      
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        style={styles.input}
      >
        <option>Conference</option>
        <option>Atelier</option>
        <option>Personnel</option>
      </select>
      
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{...styles.input, minHeight: '80px'}}
      />
      
      <div style={styles.buttons}>
        <button onClick={handleAjouter} style={styles.saveButton}>
          Enregistrer
        </button>
        <button onClick={() => props.setShowForm(false)} style={styles.cancelButton}>
          Annuler
        </button>
      </div>
    </div>
  );
}

const styles = {
  cnt: {
    padding: '20px',
    background: 'white',
    marginBottom: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  title: {
    margin: '0 0 20px 0',
    fontSize: '22px'
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '14px',
    boxSizing: 'border-box'
  },
  buttons: {
    display: 'flex',
    gap: '10px'
  },
  saveButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    background: '#4caf50',
    color: 'white',
    cursor: 'pointer',
    fontSize: '14px'
  },
  cancelButton: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    background: '#ccc',
    color: '#333',
    cursor: 'pointer',
    fontSize: '14px'
  }
};
