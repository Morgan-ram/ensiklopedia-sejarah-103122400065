
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser, getProfile } from '../services/api';

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await loginUser({ email, password });
      await getProfile();
      navigate('/');
    } catch (err) {
      setError(err.message);
      localStorage.removeItem('accessToken');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <h1>Ensiklopedia Sejarah</h1>
        <h2>Selamat Datang</h2>
        <p>Silakan login untuk melanjutkan.</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password"
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Memproses...' : 'Login'}
          </button>
        </form>

        <p>
          Belum punya akun? <Link to="/register">Register</Link>
        </p>
      </section>
    </main>
  );
}

export default Login;
