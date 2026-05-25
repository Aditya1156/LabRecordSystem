import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function AppDebug() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = async (credentials: { username: string; password: string }) => {
    // Simple login simulation
    if (credentials.username === 'admin' && credentials.password === 'admin') {
      localStorage.setItem('token', 'mock-token');
      setIsAuthenticated(true);
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <Router>
      <div style={{ minHeight: "100vh", backgroundColor: "#f9fafb" }}>
        {isAuthenticated ? (
          <>
            <nav style={{ backgroundColor: "white", padding: "1rem", borderBottom: "1px solid #e5e7eb", marginBottom: "2rem" }}>
              <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1 style={{ color: "#2563eb", fontSize: "1.5rem", fontWeight: "bold" }}>Lab Experiment System</h1>
                <button onClick={handleLogout} style={{ padding: "0.5rem 1rem", backgroundColor: "#ef4444", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer" }}>
                  Logout
                </button>
              </div>
            </nav>
            <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1rem" }}>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={
                  <div style={{ padding: "2rem", backgroundColor: "white", borderRadius: "0.5rem", boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)" }}>
                    <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>Dashboard</h2>
                    <p style={{ color: "#6b7280", marginBottom: "2rem" }}>Welcome to the Lab Experiment System!</p>
                    
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem", marginBottom: "2rem" }}>
                      <div style={{ padding: "1.5rem", backgroundColor: "#dbeafe", borderRadius: "0.5rem", border: "1px solid #3b82f6" }}>
                        <h3 style={{ color: "#1e40af", marginBottom: "0.5rem" }}>Total Students</h3>
                        <p style={{ fontSize: "2rem", fontWeight: "bold", color: "#1e40af" }}>0</p>
                      </div>
                      <div style={{ padding: "1.5rem", backgroundColor: "#d1fae5", borderRadius: "0.5rem", border: "1px solid #10b981" }}>
                        <h3 style={{ color: "#065f46", marginBottom: "0.5rem" }}>Total Experiments</h3>
                        <p style={{ fontSize: "2rem", fontWeight: "bold", color: "#065f46" }}>0</p>
                      </div>
                      <div style={{ padding: "1.5rem", backgroundColor: "#e9d5ff", borderRadius: "0.5rem", border: "1px solid #9333ea" }}>
                        <h3 style={{ color: "#6b21a8", marginBottom: "0.5rem" }}>Assignments</h3>
                        <p style={{ fontSize: "2rem", fontWeight: "bold", color: "#6b21a8" }}>0</p>
                      </div>
                      <div style={{ padding: "1.5rem", backgroundColor: "#fed7aa", borderRadius: "0.5rem", border: "1px solid "#ea580c" }}>
                        <h3 style={{ color: "#9a3412", marginBottom: "0.5rem" }}>Average Marks</h3>
                        <p style={{ fontSize: "2rem", fontWeight: "bold", color: "#9a3412" }}>0.0</p>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                      <div style={{ padding: "1.5rem", backgroundColor: "white", borderRadius: "0.5rem", border: "1px solid #e5e7eb" }}>
                        <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem" }}>Quick Actions</h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                          <button style={{ padding: "0.75rem", backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer", textAlign: "left" }}>
                            Add New Student
                          </button>
                          <button style={{ padding: "0.75rem", backgroundColor: "#6b7280", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer", textAlign: "left" }}>
                            Create Experiment
                          </button>
                          <button style={{ padding: "0.75rem", backgroundColor: "#10b981", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer", textAlign: "left" }}>
                            Generate Assignments
                          </button>
                        </div>
                      </div>
                      <div style={{ padding: "1.5rem", backgroundColor: "white", borderRadius: "0.5rem", border: "1px solid #e5e7eb" }}>
                        <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "1rem" }}>System Status</h3>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ color: "#6b7280" }}>Database Connection</span>
                            <span style={{ color: "#10b981" }}>Connected</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between" }}>
                            <span style={{ color: "#6b7280" }}>API Status</span>
                            <span style={{ color: "#10b981" }}>Operational</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                } />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </main>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh", backgroundColor: "#f9fafb" }}>
            <div style={{ padding: "2rem", backgroundColor: "white", borderRadius: "0.5rem", boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)", maxWidth: "400px", width: "100%" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem", textAlign: "center" }}>Login</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const username = formData.get('username') as string;
                const password = formData.get('password') as string;
                handleLogin({ username, password }).catch(console.error);
              }}>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ display: "block", marginBottom: "0.5rem", color: "#374151" }}>Username</label>
                  <input name="username" type="text" defaultValue="admin" style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "0.25rem" }} />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label style={{ display: "block", marginBottom: "0.5rem", color: "#374151" }}>Password</label>
                  <input name="password" type="password" defaultValue="admin" style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "0.25rem" }} />
                </div>
                <button type="submit" style={{ width: "100%", padding: "0.75rem", backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "0.5rem", cursor: "pointer" }}>
                  Login
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default AppDebug;
