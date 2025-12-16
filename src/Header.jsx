import React  from 'react';
 export default function Header(props ) {
  return (
    <div style={{ padding: '45px', background: 'white', marginBottom: '20px', borderRadius: '8px' }}>
      <h1 style={{ margin: 0, fontSize: '50px', textAlign:`center`}}>📅 Events Planner </h1>
      <p style={{ color: '#666', textAlign:`center` }}>{props.events.length}  evenements</p>
    </div>
  );
}
