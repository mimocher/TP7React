import React, { useState } from 'react';
import Header from "./Header";
import EventItem from "./EventItem";
import AddEvent from "./AddEvent";
import SearchEvent from "./SearchEvent";

export default function EventList() {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Photographie",
      description: "desc de photoo",
      date: "2025-12-19",
      location: "Tanger",
      type: "Atelier"
    },
    {
      id: 2,
      title: "Machine Learning",
      description: "Learning machine",
      date: "2025-12-27",
      location: "à distance",
      type: "Conférence"
    }
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [typeSelectionne, setTypeSelectionne] = useState("Tous");
  const [triDate, setTriDate] = useState(false);

  const supprimerEve = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  // Filtrage
  let evenementsfiltrees = typeSelectionne === "Tous" 
    ? events 
    : events.filter(e => e.type === typeSelectionne);

  // Tri par date
  if (triDate) {
    evenementsfiltrees = [...evenementsfiltrees].sort((x, y) => 
      new Date(x.date) - new Date(y.date)
    );
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#f5f5f5', 
      padding: '20px' 
    }}>
      <div style={{ 
        maxWidth: '900px', 
        margin: '0 auto' 
      }}>
        <Header events={events} />
        
        <SearchEvent 
          typeSelectionne={typeSelectionne}
          setTypeSelectionne={setTypeSelectionne}
          triDate={triDate}
          setTriDate={setTriDate}
        />

        <button 
          onClick={() => setShowForm(true)}
          style={{
            padding: '10px 20px',
            marginBottom: '20px',
            border: 'none',
            borderRadius: '5px',
            background: '#2196f3',
            color: 'white',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          ➕ Ajouter un nouveau événement
        </button>

        <AddEvent 
          showForm={showForm}
          setShowForm={setShowForm}
          events={events}
          setEvents={setEvents}
        />

        <div>
          {evenementsfiltrees.map(event => (
            <EventItem 
              key={event.id} 
              event={event}
              supprimerEve={supprimerEve}
            />
          ))}
        </div>
      </div>
    </div>
  );
}