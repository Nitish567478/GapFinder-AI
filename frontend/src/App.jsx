import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Materials } from './pages/Materials';
import { TopicMap } from './pages/TopicMap';
import { DiagnosticQuiz } from './pages/DiagnosticQuiz';
import { QuizResults } from './pages/QuizResults';
import { GapReport } from './pages/GapReport';
import { RevisionPlan } from './pages/RevisionPlan';
import { Progress } from './pages/Progress';
import { ExplainTopic } from './pages/ExplainTopic';
import { Settings } from './pages/Settings';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <div className="w-8 h-8 border-3 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
                                     
          <Route path="/" element={<LandingPage />} />
          
                                
          <Route path="/login" element={<Login />} />
          
                                           
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/app" element={<Navigate to="/dashboard" replace />} />
          <Route path="/materials" element={<ProtectedRoute><Materials /></ProtectedRoute>} />
          <Route path="/topics" element={<ProtectedRoute><TopicMap /></ProtectedRoute>} />
          <Route path="/quiz" element={<ProtectedRoute><DiagnosticQuiz /></ProtectedRoute>} />
          <Route path="/quiz/results/:attemptId" element={<ProtectedRoute><QuizResults /></ProtectedRoute>} />
          <Route path="/gap-report" element={<ProtectedRoute><GapReport /></ProtectedRoute>} />
          <Route path="/revision-plan" element={<ProtectedRoute><RevisionPlan /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
          <Route path="/tutor" element={<ProtectedRoute><ExplainTopic /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
