import React, { useState } from "react";

function NotificationCounter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 15, border: '1px solid #ddd', borderRadius: 8 }}>
      <h3>Compteur de notifications</h3>
      <p>Notifications lues : <strong>{count}</strong></p>
      <button 
        onClick={() => setCount(count + 1)}
        style={{
          padding: '8px 16px',
          backgroundColor: '#339af0',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer',
          marginRight: 10
        }}
      >
        Marquer une notification lue
      </button>
      <button 
        onClick={() => setCount(0)}
        style={{
          padding: '8px 16px',
          backgroundColor: '#868e96',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer'
        }}
      >
        Réinitialiser
      </button>
    </div>
  );
}

export default NotificationCounter;