import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { KeyRound, User as UserIcon, Loader2, Eye, EyeOff } from 'lucide-react';
import api from '../lib/axios';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Untuk auth session laravel, disarankan memanggil route CSRF token dulu, namun di API biasanya tidak perlu jika stateless.
      // Kita langsung hit /api/login:
      const res = await api.post('/login', { username, password });
      
      // Simpan data user ke local storage
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Redirect ke dashboard
      navigate('/dashboard');
    } catch (err) {
      if (err.response?.status === 422) {
        // Validation Error dari Laravel
        const msgs = err.response.data.errors;
        setError(msgs[Object.keys(msgs)[0]][0]);
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Koneksi ke server gagal. Pastikan backend menyala.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-blob"></div>
      <div className="auth-card glass-panel">
        <div className="auth-header">
          <h1>PakaiAja</h1>
          <p>Login ke akun Anda untuk melanjutkan</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Username</label>
            <div style={{ position: 'relative' }}>
              <UserIcon style={{ position: 'absolute', top: 12, left: 12, color: 'var(--text-secondary)' }} size={20} />
              <input 
                type="text" 
                className="glass-input" 
                style={{ paddingLeft: 40 }}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <KeyRound style={{ position: 'absolute', top: 12, left: 12, color: 'var(--text-secondary)' }} size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                className="glass-input"
                style={{ paddingLeft: 40, paddingRight: 40 }}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', top: 10, right: 10, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
              >
                 {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
              </button>
            </div>
            {error && <div className="error-text">{error}</div>}
          </div>

          <button 
            type="submit" 
            className="glass-button primary" 
            disabled={loading}
            style={{ marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
          >
            {loading ? <><span style={{ display:'inline-block', animation:'spin 1s linear infinite'}}><Loader2 size={18}/></span> Memverifikasi...</> : 'Login Sekarang'}
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Gunakan username: <strong>admin</strong> | pw: <strong>password</strong>
          <br /><br />
          Belum punya akun? <Link to="/register" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Daftar sekarang</Link>
        </div>
      </div>
    </div>
  );
}
