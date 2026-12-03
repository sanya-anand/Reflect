import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './contexts/AuthContext';

import AuthLayout from './layouts/AuthLayout';
import AppLayout from './layouts/AppLayout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import JournalEditor from './pages/JournalEditor';
import JournalList from './pages/JournalList';
import Analytics from './pages/Analytics';

// We will create this page in the next milestone if needed
const PlaceholderPage = ({ title }) => (
  <div className="flex items-center justify-center min-h-[50vh] text-2xl font-semibold text-textMuted">
    {title} - Coming Soon
  </div>
);

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-primary">Loading...</div>;
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Public Route Wrapper (redirects to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-primary">Loading...</div>;
  }
  
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function App() {
  return (
    <Router>
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1A2235',
          color: '#F8FAFC',
          border: '1px solid #334155'
        }
      }} />
      
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />

        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
        </Route>
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/journals" element={<JournalList />} />
          <Route path="/write" element={<JournalEditor />} />
          <Route path="/journals/:id" element={<PlaceholderPage title="Journal Detail" />} />
          <Route path="/analytics" element={<Analytics />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
