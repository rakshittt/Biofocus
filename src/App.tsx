import { useState } from "react";
import { Dashboard } from "./components/dashboard/Dashboard";
import { AuthView } from "./components/auth/AuthView";
import { ProfileView } from "./components/profile/ProfileView";
import { useAuth } from "./context/AuthContext";

type View = 'dashboard' | 'profile';

function App() {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState<View>('dashboard');

  if (!isAuthenticated) {
    return <AuthView />;
  }

  if (currentView === 'profile') {
    return <ProfileView onBack={() => setCurrentView('dashboard')} />;
  }

  return <Dashboard onProfileClick={() => setCurrentView('profile')} />;
}

export default App;
