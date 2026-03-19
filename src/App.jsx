import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import TeamPage from './pages/TeamPage';
import SubmissionPage from './pages/SubmissionPage';
import GuidelinesPage from './pages/GuidelinesPage';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/auth" replace />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/team" element={
          <ProtectedRoute><TeamPage /></ProtectedRoute>
        } />
        <Route path="/submission" element={
          <ProtectedRoute><SubmissionPage /></ProtectedRoute>
        } />
        <Route path="/guidelines" element={
          <ProtectedRoute><GuidelinesPage /></ProtectedRoute>
        } />
      </Routes>
    </AuthProvider>
  );
}

export default App;
