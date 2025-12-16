import React, { useState } from 'react';

 export default function EventItem( props ) {
  return (
    <div >
      <div>
        <div style={{ border: '1px solid black', padding:`10px` }}>
          <h3 style={{ margin: '20px', fontSize: '20px' }}>{props.events.title}</h3>
          <p style={{ margin: '10px' }}>📅 {props.events.date}  </p>
             <p style={{ margin: '10px' }} >📅 {props.events.description}  </p>
             <p>{props.events.type}</p>
          
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{
            padding: '8px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            backgroundColor:`pink`

          }}>
            ✏️ Modifier le par ici
          </button>
          <button onClick={(e) => props.supprimerEve(props.events.id)} style={{
            padding: '8px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
             backgroundColor:`gray`
            
          }}>
            ❌Supprimer cet evenement
          </button>
        </div>
      </div>
      
     
    </div>
  );
}