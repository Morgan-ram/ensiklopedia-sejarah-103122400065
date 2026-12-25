
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import AppHeader from './components/AppHeader';
import StatistikTokoh from './components/StatistikTokoh';
import FormTokoh from './components/FormTokoh';
import DaftarTokoh from './components/DaftarTokoh';
import AppFooter from './components/AppFooter';

import {
  getTokoh,
  tambahTokoh as tambahTokohAPI,
  updateTokoh as updateTokohAPI,
  hapusTokoh as hapusTokohAPI,
  logoutUser,
} from './services/api';

import './App.css';

function Home({ user }) {
  const navigate = useNavigate();

  const [tokohList, setTokohList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tokohEdit, setTokohEdit] = useState(null);

  useEffect(() => {
    const ambilDataTokoh = async () => {
      try {
        const data = await getTokoh();
        setTokohList(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    ambilDataTokoh();
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate('/login', { replace: true });
  };

  const tambahTokoh = async (tokohBaru) => {
    try {
      const data = await tambahTokohAPI(tokohBaru);
      setTokohList((sebelumnya) => [...sebelumnya, data]);
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const editTokoh = async (id, dataBaru) => {
    try {
      const data = await updateTokohAPI(id, dataBaru);

      setTokohList((sebelumnya) =>
        sebelumnya.map((tokoh) =>
          tokoh.id === id ? data : tokoh
        )
      );

      setTokohEdit(null);
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const hapusTokoh = async (id) => {
    const konfirmasi = window.confirm(
      'Apakah Anda yakin ingin menghapus tokoh ini?'
    );

    if (!konfirmasi) return;

    try {
      await hapusTokohAPI(id);

      setTokohList((sebelumnya) =>
        sebelumnya.filter((tokoh) => tokoh.id !== id)
      );

      if (tokohEdit?.id === id) {
        setTokohEdit(null);
      }

      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <AppHeader />

      <main className="container">
        <section className="auth-section">
          <h2>Selamat datang, {user?.nama || user?.email}!</h2>
          <p>Email: {user?.email}</p>
          <p>Status: Sudah login</p>

          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </section>

        <StatistikTokoh jumlah={tokohList.length} />

        {error && <p className="error-message">{error}</p>}

        {loading ? (
          <p>Memuat data tokoh sejarah...</p>
        ) : (
          <>
            <FormTokoh
              onTambah={tambahTokoh}
              onUpdate={editTokoh}
              tokohEdit={tokohEdit}
              onBatalEdit={() => setTokohEdit(null)}
            />

            <DaftarTokoh
              tokohList={tokohList}
              onHapus={hapusTokoh}
              onEdit={setTokohEdit}
            />
          </>
        )}
      </main>

      <AppFooter />
    </>
  );
}

export default Home;
