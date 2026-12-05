import { Navigate } from 'react-router-dom';

function ProtectedRoute({ user, loading, children }) {
  if (loading) {
    return <p className="auth-loading">Checking your login...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;