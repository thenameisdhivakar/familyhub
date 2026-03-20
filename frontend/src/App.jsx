import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './pages/layouts/Sidebar';
import Navbar from './pages/layouts/Navbar';
import ExpenseDashboard from './components/ExpenseDashboard';
import Login from './components/Login'; // Import Login

const App = () => {
  const [user, setUser] = useState(null); // Auth State

  const handleLogin = (userData) => {
    setUser(userData); // Store name and role (Admin/Viewer)
  };

  const handleLogout = () => {
    setUser(null);
  };

  // If user is NOT logged in, only show the Login page
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex bg-slate-950 min-h-screen font-sans">
      <Sidebar user={user} onLogout={handleLogout} />

      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Navbar user={user} />

        <main className="p-8">
          <Routes>
            <Route path="/" element={<Navigate to="/expenses" />} />
            <Route path="/expenses" element={<ExpenseDashboard user={user} />} />
            {/* Add more protected routes here */}
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;