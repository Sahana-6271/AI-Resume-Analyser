import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import {
  checkBackend,
  getCurrentUser,
  logoutUser
} from './services/api.js';

import Sidebar from './components/Sidebar.jsx';
import Navbar from './components/Navbar.jsx';

import Dashboard from './pages/Dashboard.jsx';
import ResumeAnalysis from './pages/ResumeAnalysis.jsx';
import SkillGap from './pages/SkillGap.jsx';
import JobMatching from './pages/JobMatching.jsx';
import ResumeImprovement from './pages/ResumeImprovement.jsx';
import Settings from './pages/Settings.jsx';

import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState("Checking...");

  useEffect(() => {
    getCurrentUser()
      .then((data) => {
        if (data && data.user) {
          setUser(data.user);
        }
      })
      .catch(() => {
        setUser(null);
      })
      .finally(() => {
        setAuthLoading(false);
      });

    checkBackend().then((data) => {
      setBackendStatus(data ? data.status : "Disconnected");
    });
  }, []);

  async function handleLogout() {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout error:", error);
    }

    setUser(null);
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* Public pages */}
        <Route
          path="/login"
          element={
            user ? <Navigate to="/" replace /> :
            <Login onLogin={setUser} />
          }
        />

        <Route
          path="/register"
          element={
            user ? <Navigate to="/" replace /> :
            <Register />
          }
        />

        {/* Protected application */}
        <Route
          path="/*"
          element={
            <ProtectedRoute user={user} loading={authLoading}>
              <div className="app-layout">

                <Sidebar />

                <main className="main-content">

                  <p style={{ padding: "8px 20px", color: "green" }}>
                    Backend Status: {backendStatus}
                  </p>

                  <Navbar user={user} onLogout={handleLogout} />

                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/resume-analysis" element={<ResumeAnalysis />} />
                    <Route path="/skill-gap" element={<SkillGap />} />
                    <Route path="/job-matching" element={<JobMatching />} />
                    <Route path="/resume-improvement" element={<ResumeImprovement />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>

                </main>
              </div>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;