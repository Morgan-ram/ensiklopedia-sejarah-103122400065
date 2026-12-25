
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getProfile, logoutUser } from './services/api';

function ProtectedRoute({ children }) {
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const verifyToken = async () => {
      const token = localStorage.getItem('accessToken');

      if (!token) {
        setChecking(false);
        return;
      }

      try {
        const data = await getProfile();
        setUser(data.user);
        setAuthorized(true);
      } catch {
        logoutUser();
        setAuthorized(false);
      } finally {
        setChecking(false);
      }
    };

    verifyToken();
  }, []);

  if (checking) {
    return <p>Memeriksa autentikasi...</p>;
  }

  if (!authorized) {
    return <Navigate to="/login" replace />;
  }

  return typeof children === 'function'
    ? children(user)
    : children;
}

export default ProtectedRoute;
