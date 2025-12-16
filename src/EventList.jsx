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
      date: "2024-12-27",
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
  

  let evenementsfiltrees = typeSelectionne === "Tous" 
    ? events 
    : events.filter(e => e.type === typeSelectionne);
     if (triDate) {
    evenementsfiltrees = [...evenementsfiltrees].sort((x, y) => 
      new Date(x.date) - new Date(y.date)
    );
  }
 
  return (
    
      <div>
         
        <Header events={events} />  <SearchEvent 
  typeSelectionne={typeSelectionne}
  setTypeSelectionne={setTypeSelectionne}
  triDate={triDate}
  setTriDate={setTriDate}
/>
        

        <div>

          {evenementsfiltrees.map(event => (
            <EventItem key={event.id}  setEvents={setEvents} events={event} 
            supprimerEve={supprimerEve}
             
            />
          ))}
        </div>

    <br></br>
        <button 
          onClick={() => setShowForm(true)}
          style={{
            background: '#2196f3',
            
          }}
        >
          ➕ Ajouter un nouveau evenement
        </button>
        <AddEvent 
          showForm={showForm}
          setShowForm={setShowForm}
          events={events}
          setEvents={setEvents}
          
        />
        
       
      </div>
     )
}

  
      
  
  