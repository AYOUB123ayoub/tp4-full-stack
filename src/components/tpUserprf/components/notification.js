import React, { useState, useEffect } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications([
        'Bienvenue dans l\'application !',
        'Nouveau message reçu',
        'Mise à jour disponible'
      ]);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <p>Chargement des notifications...</p>;

  return (
    <div style={{ marginBottom: 20, padding: 15, border: '1px solid #ddd', borderRadius: 8 }}>
      <h3>Notifications</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notifications.map((note, i) => (
          <li key={i} >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notifications;