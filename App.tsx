import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import LoginForm from './views/LoginForm';
import StaffDashboard from './views/StaffDashboard';
import AdminDashboard from './views/AdminDashboard';
import { User, UserRole } from './types';
import { login, logout, getCurrentSession, initializeDB } from './services/storage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    // Initialize mock database for first-time run
    initializeDB();
    
    // Check for existing session
    const session = getCurrentSession();
    if (session) {
      setUser(session);
    }
    setLoading(false);
  }, []);

  const handleLogin = async (email: string) => {
    setLoginLoading(true);
    try {
      const loggedInUser = await login(email);
      if (loggedInUser) {
        setUser(loggedInUser);
      } else {
        alert("Invalid email or user inactive. Try 'admin@everest.edu' or 'staff@everest.edu'");
      }
    } catch (error) {
      console.error(error);
      alert("Login failed");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading App...</div>;

  return (
    <Layout user={user} onLogout={handleLogout}>
      {!user ? (
        <LoginForm onLogin={handleLogin} loading={loginLoading} />
      ) : user.role === UserRole.ADMIN ? (
        <AdminDashboard />
      ) : (
        <StaffDashboard user={user} />
      )}
    </Layout>
  );
};

export default App;
