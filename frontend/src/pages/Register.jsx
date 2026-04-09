import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { KeyRound, User as UserIcon, Mail, Loader2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password_confirmation: '',
    role: 'peminjam'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/register', formData);
      toast.success('Registrasi akun berhasil! Silakan login.');
      navigate('/login');
    } catch (err) {
      if (err.response?.status === 422) {
        const msgs = err.response.data.errors || err.response.data.message;
        if(err.response.data.errors) {
            setError(msgs[Object.keys(msgs)[0]][0]);
        } else {
            setError(msgs);
        }
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Pendaftaran gagal. Periksa koneksi backend.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card glass-panel" style={{ maxWidth: '450px' }}>
        <div className="auth-header">
          <h1>Daftar PakaiAja</h1>
          <p>Mendaftar akun Peminjam baru</p>
        </div>

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Username</label>
            <div style={{ position: 'relative' }}>
              <UserIcon style={{ position: 'absolute', top: 12, left: 12, color: 'var(--text-secondary)' }} size={20} />
              <input 
                type="text" 
                className="glass-input" 
                style={{ paddingLeft: 40 }}
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                placeholder="Buat username unit"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', top: 12, left: 12, color: 'var(--text-secondary)' }} size={20} />
              <input 
                type="email" 
                className="glass-input" 
                style={{ paddingLeft: 40 }}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="nama@email.com"
                required
              />
            </div>
          </div>



          <div style={{ display: 'flex', gap: '10px' }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Password</label>
              <div style={{ position: 'relative' }}>
                <KeyRound style={{ position: 'absolute', top: 12, left: 12, color: 'var(--text-secondary)' }} size={16} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="glass-input"
                  style={{ paddingLeft: 36, paddingRight: 36 }}
                  minLength="6"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', top: 10, right: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                >
                   {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
            </div>

            <div className="form-group" style={{ flex: 1 }}>
              <label>Konfirmasi Pass</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showConfirm ? "text" : "password"} 
                  className="glass-input"
                  style={{ paddingRight: 36 }}
                  minLength="6"
                  value={formData.password_confirmation}
                  onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  style={{ position: 'absolute', top: 10, right: 8, background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
                >
                   {showConfirm ? <EyeOff size={18}/> : <Eye size={18}/>}
                </button>
              </div>
            </div>
          </div>

          {error && <div className="error-text" style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

          <button 
            type="submit" 
            className="glass-button primary" 
            disabled={loading}
            style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
          >
            {loading ? <><span style={{ display:'inline-block', animation:'spin 1s linear infinite'}}><Loader2 size={18}/></span> Memproses...</> : 'Buat Akun'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
           Sudah mempunyai akun? <Link to="/login" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Login sekarang</Link>
        </div>
      </div>
    </div>
  );
}
