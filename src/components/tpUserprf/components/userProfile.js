import React, { useContext } from "react";
import { UserContext } from "../userContext";

function UserProfile() {
  const { user, toggleConnection } = useContext(UserContext);

  return (
    <div style={{ marginBottom: 20, padding: 15, border: '1px solid #ddd', borderRadius: 8 }}>
      <h2>Profil utilisateur</h2>
      <p><strong>Nom :</strong> {user.name}</p>
      <p><strong>Statut :</strong> {user.connected ? 'Connecté' : 'Déconnecté'}</p>
      <button 
        onClick={toggleConnection}
        style={{
          padding: '8px 16px',
          backgroundColor: user.connected ? '#ff6b6b' : '#51cf66',
          color: 'white',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer'
        }}
      >
        {user.connected ? 'Se déconnecter' : 'Se connecter'}
      </button>
    </div>
  );
}

export default UserProfile;