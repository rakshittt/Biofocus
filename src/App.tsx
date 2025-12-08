import { Dashboard } from "./components/dashboard/Dashboard";
import { AuthView } from "./components/auth/AuthView";
import { useAuth } from "./context/AuthContext";

function App() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthView />;
  }

  return <Dashboard />;
}

export default App;
