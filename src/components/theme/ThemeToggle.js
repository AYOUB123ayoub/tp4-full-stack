import React from 'react';
import { useTheme } from './ThemeContext';

function ThemeToggle() {
  // Vérification de sécurité avant la déstructuration
  const themeContext = useTheme();
  
  // Si useTheme() a réussi, nous pouvons déstructurer
  const { theme, toggleTheme } = themeContext;
  
  return (
    <div>
      <p>Thème actuel : {theme}</p>
      <button onClick={toggleTheme}>Changer le thème</button>
    </div>
  );
}

export default ThemeToggle;