
import { Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Home from './Home';
import ProtectedRoute from './ProtectedRoute';

import './App.css';

function App() {
  return (
    <Routes>
      {/* Halaman Login */}
      <Route path="/login" element={<Login />} />

      {/* Halaman Register */}
      <Route path="/register" element={<Register />} />

      {/* Halaman utama hanya untuk pengguna yang sudah login */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            {(user) => <Home user={user} />}
          </ProtectedRoute>
        }
      />

      {/* Rute yang tidak dikenal diarahkan ke halaman utama */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
