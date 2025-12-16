import React from 'react';
function SearchEvent(props) {
  return (
    <div>
      <select  value={props.typeSelectionne}onChange={(e) => props.setTypeSelectionne(e.target.value)}>
        <option value="Tous">Tous</option>
        <option value="Atelier">Atelier</option>
        <option value="Conference">Conference</option>
        <option value="Personnel">Personnel</option>
        <option value="Autre">Autre</option>
      </select>

     <button 
          onClick={() => props.setTriDate(!props.triDate)}
        >
          {props.triDate ? "📅 Triee par la date la plus ancienne" : "📅 Trier par date"}
        </button>
    </div>
  );
}

export default SearchEvent;