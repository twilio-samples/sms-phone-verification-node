import { Routes, Route, Navigate } from 'react-router-dom';
import { Spinner, Box } from '@twilio-paste/core';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import RegisterForm from './components/RegisterForm';
import LoginForm from './components/LoginForm';
import VerifyForm from './components/VerifyForm';
import Dashboard from './components/Dashboard';

function PrivateRoute({ children, requireVerified = false }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" paddingY="space100">
        <Spinner decorative={false} title="Loading" />
      </Box>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (requireVerified && !user.verified) {
    return <Navigate to="/verify" />;
  }

  return children;
}

function PublicRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" paddingY="space100">
        <Spinner decorative={false} title="Loading" />
      </Box>
    );
  }

  if (user) {
    return user.verified ? <Navigate to="/" /> : <Navigate to="/verify" />;
  }

  return children;
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route
          path="/"
          element={
            <PrivateRoute requireVerified>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterForm />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginForm />
            </PublicRoute>
          }
        />
        <Route
          path="/verify"
          element={
            <PrivateRoute>
              <VerifyForm />
            </PrivateRoute>
          }
        />
      </Routes>
    </Layout>
  );
}
