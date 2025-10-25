import logo from './logo.svg';
import './App.css';
import Time from './components/time/time'
import ThemeToggle from './components/theme/ThemeToggle';
import {ThemeProvider} from './components/theme/ThemeContext'
import UserList from './components/api/UserList';

import { UserProvider } from './components/tpUserprf/userContext';
import UserProfile from './components/tpUserprf/components/userProfile';
import NotificationCounter from './components/tpUserprf/components/notificationCounter';
import Notifications from './components/tpUserprf/components/notification';

function App() {
  return (
      <>
        <Time/>
    <ThemeProvider>
        <ThemeToggle/>
  </ThemeProvider>

  <div>
<h1>TP - Appel API avec useEffect</h1> <UserList />
</div>


    <UserProvider>
      <div style={{ fontFamily: 'Arial, sans-serif', padding: 20, maxWidth: 600, margin: '0 auto' }}>
        <h1 style={{ color: '#333', textAlign: 'center' }}>Application React - TP Hooks</h1>
        <UserProfile />
        <Notifications />
        <NotificationCounter />
      </div>
    </UserProvider>
      </>
  );
}

export default App;
