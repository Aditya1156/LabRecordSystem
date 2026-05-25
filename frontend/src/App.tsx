import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Experiments from "./pages/Experiments";
import Assignments from "./pages/AssignmentsSimple";
import Marks from "./pages/MarksSimple";
import Login from "./pages/Login";
import Landing from "./pages/Landing";
import Navbar from "./components/Navbar";
import { authAPI } from "./services/api";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      authAPI.validateToken()
        .then(() => setIsAuthenticated(true))
        .catch(() => localStorage.removeItem("token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = async (credentials: { username: string; password: string }) => {
    const response = await authAPI.login(credentials);
    if (!response.token) throw new Error('No token received from server');
    localStorage.setItem("token", response.token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-soft">
        <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white shadow-card">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-500 animate-pulse"></div>
          <div className="text-slate-700 font-medium">Loading…</div>
        </div>
      </div>
    );
  }

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            isAuthenticated
              ? <Navigate to="/dashboard" replace />
              : <LoginRoute onLogin={handleLogin} />
          }
        />
        <Route
          path="/*"
          element={
            isAuthenticated
              ? <ProtectedShell onLogout={handleLogout} />
              : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </Router>
  );
}

function LoginRoute({ onLogin }: { onLogin: (c: { username: string; password: string }) => Promise<void> }) {
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };
  const handle = async (c: { username: string; password: string }) => {
    await onLogin(c);
    navigate(location.state?.from || '/dashboard', { replace: true });
  };
  return <Login onLogin={handle} />;
}

function ProtectedShell({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onLogout={onLogout} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/experiments" element={<Experiments />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/marks" element={<Marks />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
