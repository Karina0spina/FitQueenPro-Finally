import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Login } from './components/Login';
import { Home } from './components/Home';
import { Classes } from './components/Classes';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Reservations } from './components/Reservations';

type View = 'login' | 'home' | 'classes' | 'user-dashboard' | 'admin-dashboard' | 'reservations';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
  const [userName, setUserName] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [selectedClassName, setSelectedClassName] = useState<string>('');

  const handleLogin = (role: 'user' | 'admin', name: string) => {
    setIsLoggedIn(true);
    setUserRole(role);
    setUserName(name);
    if (role === 'admin') {
      setCurrentView('admin-dashboard');
    } else {
      setCurrentView('user-dashboard');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setUserName('');
    setCurrentView('home');
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view as View);
  };

  const handleSelectClass = (classId: string, className: string) => {
    setSelectedClass(classId);
    setSelectedClassName(className);
  };

  return (
    <div className="min-h-screen bg-white">
      {currentView !== 'login' && (
        <Navbar
          currentView={currentView}
          onNavigate={handleNavigate}
          isLoggedIn={isLoggedIn}
          userRole={userRole}
          onLogout={handleLogout}
        />
      )}

      {currentView === 'login' && <Login onLogin={handleLogin} />}

      {currentView === 'home' && (
        <Home onNavigate={handleNavigate} isLoggedIn={isLoggedIn} />
      )}

      {currentView === 'classes' && (
        <Classes
          onNavigate={handleNavigate}
          onSelectClass={handleSelectClass}
          isLoggedIn={isLoggedIn}
        />
      )}

      {currentView === 'user-dashboard' && isLoggedIn && userRole === 'user' && (
        <UserDashboard userName={userName} onNavigate={handleNavigate} />
      )}

      {currentView === 'admin-dashboard' && isLoggedIn && userRole === 'admin' && (
        <AdminDashboard userName={userName} onNavigate={handleNavigate} />
      )}

      {currentView === 'reservations' && (
        <Reservations
          selectedClass={selectedClass}
          selectedClassName={selectedClassName}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}

export default App;
