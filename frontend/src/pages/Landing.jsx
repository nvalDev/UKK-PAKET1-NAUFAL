import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShieldCheck, Zap, Bot, ArrowRight, BookOpen } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'radial-gradient(ellipse at top, #1e293b, #0f172a)' }}>
      <style>{`
        @keyframes fadeUp {
           from { opacity: 0; transform: translateY(40px); }
           to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
           from { opacity: 0; }
           to { opacity: 1; }
        }
        .anim-fade-up {
           animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
           opacity: 0;
        }
        .anim-fade-in {
           animation: fadeIn 1.2s ease-in-out forwards;
           opacity: 0;
        }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.3s; }
        .delay-3 { animation-delay: 0.5s; }
        .delay-4 { animation-delay: 0.7s; }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar glass-panel anim-fade-in" style={{ borderRadius: '0 0 24px 24px', position: 'fixed', width: '100%', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '1rem' }}>
          <Package color="var(--accent)" size={28} />
          <h2 style={{ margin: 0, fontWeight: 700, letterSpacing: '-0.5px', fontSize: '1.5rem', background: 'linear-gradient(90deg, #fff, #a5b4fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
             PakaiAja
          </h2>
        </div>
        <div className="nav-right" style={{ paddingRight: '1rem' }}>
           <button 
             className="glass-button" 
             style={{ width: 'auto', padding: '8px 24px', marginRight: '12px' }}
             onClick={() => navigate('/login')}
           >
             Masuk
           </button>
           <button 
             className="glass-button primary" 
             style={{ width: 'auto', padding: '8px 24px', fontWeight: 600 }}
             onClick={() => navigate('/register')}
           >
             Daftar Siswa Baru
           </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '120px 2rem 4rem 2rem', position: 'relative', overflow: 'hidden' }}>
        
        {/* Decorative Background Elements */}
        <div className="anim-fade-in" style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'rgba(99, 102, 241, 0.2)', filter: 'blur(100px)', borderRadius: '50%' }} />
        <div className="anim-fade-in" style={{ position: 'absolute', bottom: '10%', right: '15%', width: '400px', height: '400px', background: 'rgba(16, 185, 129, 0.15)', filter: 'blur(120px)', borderRadius: '50%', animationDelay: '0.4s' }} />

        <div style={{ maxWidth: '800px', textAlign: 'center', zIndex: 10 }}>
          <div className="anim-fade-up delay-1" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.2)', borderRadius: '100px', marginBottom: '2rem', color: '#a5b4fc', fontSize: '0.9rem', fontWeight: 500 }}>
             <Zap size={16} fill="currentColor" /> Sistem Terintegrasi Uji Kompetensi Keahlian
          </div>
          
          <h1 className="anim-fade-up delay-1" style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-1.5px' }}>
             Manajemen Peminjaman <br/>
             <span style={{ color: 'var(--accent)', position: 'relative' }}>
                Alat Super Cerdas.
             </span>
          </h1>
          
          <p className="anim-fade-up delay-2" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.6, maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Transformasi digital gudang sekolahmu. Ajukan peminjaman, pantau stok fisik secara *real-time*, dan kendalikan pengembalian cukup dari satu antarmuka minimalis nan futuristik.
          </p>
          
          <div className="anim-fade-up delay-3" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
             <button 
                className="glass-button primary" 
                style={{ width: 'auto', padding: '16px 32px', fontSize: '1.1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 10px 25px rgba(99,102,241,0.4)' }}
                onClick={() => navigate('/login')}
             >
                Mulai Pinjam Sekarang <ArrowRight size={20} />
             </button>
             <button 
                className="glass-button" 
                style={{ width: 'auto', padding: '16px 32px', fontSize: '1.1rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}
                onClick={() => navigate('/register')}
             >
                <BookOpen size={20} /> Buat Akun Siswa
             </button>
          </div>
        </div>

        {/* FEATURES GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', maxWidth: '1000px', width: '100%', marginTop: '5rem', zIndex: 10 }}>
           <div className="glass-panel anim-fade-up delay-3" style={{ padding: '2rem', textAlign: 'left', transition: 'transform 0.3s ease', cursor: 'default' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(99, 102, 241, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                 <ShieldCheck size={28} color="#818cf8" />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Keamanan Transaksi</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>Otentikasi berlapis dan log aktivitas mendetail. Admin dapat melacak setiap pergerakan data petugas maupun peminjam secara mutlak.</p>
           </div>

           <div className="glass-panel anim-fade-up delay-4" style={{ padding: '2rem', textAlign: 'left', transition: 'transform 0.3s ease', cursor: 'default' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                 <Bot size={28} color="#34d399" />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Asisten PakaiAja AI</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>Gudang dilengkapi kecerdasan buatan. Tanya info sisa stok, spesifikasi kategori, hingga denda langsung via obrolan cerdas.</p>
           </div>

           <div className="glass-panel anim-fade-up" style={{ padding: '2rem', textAlign: 'left', transition: 'transform 0.3s ease', cursor: 'default', animationDelay: '0.9s' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(244, 63, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                 <Zap size={28} color="#fb7185" />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Denda Terotomatisasi</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>Kalkulasi keterlambatan canggih dan dinamis. Harga per unit denda menyesuaikan nilai intrinsik masing-masing alat gudang.</p>
           </div>
        </div>

      </main>
      
      <footer className="anim-fade-in delay-2" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.2)' }}>
         &copy; 2026 PakaiAja Inc. • Uji Kompetensi Keahlian Rekayasa Perangkat Lunak.
      </footer>
    </div>
  );
}
