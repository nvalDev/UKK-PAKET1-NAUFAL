import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2, Edit2, Trash2, LogOut, Package, Users, FileText, X, AlertCircle, Printer, Activity, Plus, MessageSquare, Send, LayoutGrid, ArrowLeftRight, Database, UserCog, History } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  
  // App state
  const [activeTab, setActiveTab] = useState('katalog');
  const [loading, setLoading] = useState(true);
  
  // Data State
  const [alats, setAlats] = useState([]);
  const [kategoris, setKategoris] = useState([]);
  const [peminjamans, setPeminjamans] = useState([]);
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);

  // Modal State - Alat
  const [showAlatModal, setShowAlatModal] = useState(false);
  const [alatForm, setAlatForm] = useState({ id_alat: '', nama_alat: '', deskripsi: '', stok: '', harga: '', id_kategori: '', gambar: null });

  // Modal State - User
  const [showUserModal, setShowUserModal] = useState(false);
  const [userForm, setUserForm] = useState({ id_user: '', username: '', email: '', role: 'petugas', password: '' });


  // Detail Alat State
  const [selectedAlat, setSelectedAlat] = useState(null);

  // Search State
  const [searchAlat, setSearchAlat] = useState('');
  const [searchUser, setSearchUser] = useState('');
  
  // Borrowing State
  const [lamaPinjam, setLamaPinjam] = useState(1);

  // Invoice Print State
  const [invoiceToPrint, setInvoiceToPrint] = useState(null);

  // Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Halo! Saya AI Asisten PakaiAja. Tanyakan soal stok atau kategori alat kepadaku!' }
  ]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    const parsedUser = JSON.parse(userData);
    setUser(parsedUser);
    fetchAllData(parsedUser.role);
  }, [navigate]);

  const fetchAllData = async (role) => {
    setLoading(true);
    try {
      const resAlat = await api.get('/alat');
      setAlats(resAlat.data);

      if (['admin', 'petugas'].includes(role)) {
        const resKat = await api.get('/kategori');
        setKategoris(resKat.data);
      }

      if (role === 'admin') {
         const resLogs = await api.get('/log-aktivitas');
         setLogs(resLogs.data);
      }

      if (role === 'admin') {
         const resUser = await api.get('/users');
         setUsers(resUser.data);
      }

      const resPeminjaman = await api.get('/peminjaman');
      setPeminjamans(resPeminjaman.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try { await api.post('/logout'); } catch(e) {} 
    finally {
      localStorage.removeItem('user');
      navigate('/login');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(dateString));
  };
  
  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(number || 0);
  };

  /* ================== AKSI PEMINJAM ================== */
  const handlePinjam = async (id_alat) => {
    const tglPinjam = new Date().toISOString().split('T')[0];
    const tglKembaliObj = new Date();
    tglKembaliObj.setDate(tglKembaliObj.getDate() + Number(lamaPinjam));
    const tglKembali = tglKembaliObj.toISOString().split('T')[0];

    try {
      await api.post('/peminjaman', { id_alat, tanggal_pinjam: tglPinjam, tanggal_kembali: tglKembali });
      toast.success(`Berhasil mengajukan pinjaman untuk ${lamaPinjam} hari.`);
      fetchAllData(user.role);
    } catch (e) {
      toast.error(e.response?.data?.message || 'Gagal mengajukan pinjaman.');
    }
  };

  /* ================== AKSI ADMIN / PETUGAS ================== */
  const updateStatusPeminjaman = async (id, status) => {
    try {
      if (status === 'disetujui') await api.patch(`/peminjaman/${id}/approve`);
      if (status === 'ditolak') await api.patch(`/peminjaman/${id}/reject`);
      
      toast.success(`Peminjaman ${status}`);
      fetchAllData(user.role);
    } catch(e) {
      toast.error(e.response?.data?.message || 'Gagal mengubah status');
    }
  };

  const handlePengembalian = async (id) => {
    try {
      const defaultTgl = new Date().toISOString().split('T')[0];
      const simulatedDate = window.prompt("Tentukan Tanggal Pengembalian Aktual (Format: YYYY-MM-DD):\n\nTips Demo: \nUbah ke tanggal yang melebih batas waktu peminjaman untuk menguji sistem kalkulasi otomatis Denda (Real-time).", defaultTgl);
      
      if (!simulatedDate) return; // Cancelled by user
      
      await api.post(`/pengembalian`, { id_peminjaman: id, tanggal_kembali: simulatedDate });
      toast.success('Barang berhasil dikembalikan');
      fetchAllData(user.role);
    } catch(e) { toast.error(e.response?.data?.message || 'Gagal memproses pengembalian.'); }
  };

  const handlePrintInvoice = (p) => {
     setInvoiceToPrint(p);
     setTimeout(() => { window.print(); setInvoiceToPrint(null); }, 300);
  };

  /* ================== CRUD ALAT ================== */
  const openAlatModal = (alat = null) => {
    if (alat) setAlatForm({ ...alat, gambar: null });
    else setAlatForm({ id_alat: '', nama_alat: '', deskripsi: '', stok: '', harga: '', id_kategori: kategoris[0]?.id_kategori || '', gambar: null });
    setShowAlatModal(true);
  };

  const saveAlat = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('nama_alat', alatForm.nama_alat);
      formData.append('deskripsi', alatForm.deskripsi || '');
      formData.append('stok', alatForm.stok);
      formData.append('harga', alatForm.harga);
      formData.append('id_kategori', alatForm.id_kategori);
      if (alatForm.gambar) formData.append('gambar', alatForm.gambar);

      if (alatForm.id_alat) {
        formData.append('_method', 'PUT');
        await api.post(`/alat/${alatForm.id_alat}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/alat', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      setShowAlatModal(false);
      toast.success('Data alat disimpan');
      fetchAllData(user.role);
    } catch(e) {
      toast.error(e.response?.data?.message || 'Terjadi kesalahan.');
    }
  };

  const deleteAlat = async (id) => {
    if(!confirm('Yakin hapus alat ini?')) return;
    try {
      await api.delete(`/alat/${id}`);
      toast.success('Alat berhasil dihapus');
      fetchAllData(user.role);
    } catch(e) { toast.error(e.response?.data?.message || 'Gagal menghapus alat karena sedang dipinjam.'); }
  };

  /* ================== CRUD USER ================== */
  const openUserModal = (userItem = null) => {
    if (userItem) setUserForm({ ...userItem, password: '' });
    else setUserForm({ id_user: '', username: '', email: '', role: 'petugas', password: '' });
    setShowUserModal(true);
  };

  const saveUser = async (e) => {
    e.preventDefault();
    try {
      if (userForm.id_user) {
        await api.put(`/users/${userForm.id_user}`, userForm);
      } else {
        await api.post('/users', userForm);
      }
      setShowUserModal(false);
      toast.success('Data user disimpan');
      fetchAllData(user.role);
    } catch(e) {
      toast.error(e.response?.data?.message || 'Gagal menyimpan user.');
    }
  };

  const deleteUser = async (id) => {
    if(!confirm('Yakin hapus user ini?')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('User berhasil dihapus');
      fetchAllData(user.role);
    } catch(e) { toast.error(e.response?.data?.message || 'Gagal hapus.'); }
  };

  const tabs = [
    { id: 'katalog', label: 'Katalog', roles: ['admin', 'petugas', 'peminjam'], icon: <LayoutGrid size={16}/> },
    { id: 'peminjaman', label: 'Histori', roles: ['admin', 'petugas', 'peminjam'], icon: <ArrowLeftRight size={16}/> },
    { id: 'alat', label: 'Asset Gudang', roles: ['admin', 'petugas'], icon: <Database size={16}/> },
    { id: 'users', label: 'Manajemen Tim', roles: ['admin'], icon: <UserCog size={16}/> },
    { id: 'logs', label: 'Audit Sistem', roles: ['admin'], icon: <History size={16}/> },
  ];

  // Chatbot Auto Scroll
  useEffect(() => {
     if (chatEndRef.current) chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  if (!user) return null;

  // Chatbot Submission Logic
  const handleChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const rawMsg = chatInput.trim();
    const msg = rawMsg.toLowerCase();
    setChatMessages(prev => [...prev, { sender: 'user', text: rawMsg }]);
    setChatInput('');

    setTimeout(() => {
      let botResponse = '';
      
      // KNOWLEDGE BASE NLP (Pola Pencocokan Intent)
      const isGreeting = /(halo|hai|hey|pagi|siang|malam|bot|woy)/.test(msg);
      const isThanking = /(terima kasih|makasih|thanks|thank you|nuwun|oke|sip|mantap|yoi|baik)/.test(msg);
      const isIdentity = /(siapa kamu|siapa namamu|kamu siapa|apa itu pakaiaja|pembuatmu|siapa penciptamu|ai|nama mu)/.test(msg);
      const isHowToPinjam = /(cara pinjam|bagaimana pinjam|step pinjam|cara ngajuin|gimana pinjam|mau minjam|cara pakai)/.test(msg);
      const isHowToKembali = /(cara ngembaliin|cara kembali|pengembalian|balikin|ngembaliin)/.test(msg);
      const isAskStok = /(stok|sisa|berapa|punya|apakah|ada|ketersediaan|banyaknya|lihat aset)/.test(msg);
      const isAskKategori = /(kategori|jenis|tipe apa saja|macam|golongan|macam-macam)/.test(msg);
      const isJoking = /(kamu pinter|kamu pintar|hebat|keren|lucu|bagus|cerdas|ganteng|cantik)/.test(msg);
      
      const isAskDenda = /(denda|telat|terlambat|kalau lupa|bayar denda|hukuman|penalti)/.test(msg);
      const isAskPrice = /(harga|biaya sewa|bayar berapa|gratis nggak|bayar|tarif)/.test(msg);
      const isHelp = /(bantu|tolong|help|panduan|tidak bisa|bingung|error)/.test(msg);
      const isAskRole = /(apa tugas|tugas admin|petugas|peminjam itu apa|hak akses)/.test(msg);

      if (isIdentity) {
        botResponse = 'Saya adalah **PakaiAja AI**, asisten logistik pintar yang ada untuk membantu Anda menavigasi gudang sekolah/instansi ini! Saya tahu tentang stok barang, denda, dan aturan fasilitas kita.';
      } else if (isGreeting) {
        botResponse = `Halo kak ${user.username}! ✨ Selamat datang di Gudang PakaiAja. Ada aset/alat yang mau kakak tanyakan hari ini?`;
      } else if (isHelp) {
        botResponse = 'Tenang, saya di sini! Anda bisa menuju tab **Katalog** untuk mencari barang, **Histori** untuk melihat riwayat pinjaman Anda. Kalau Anda bingung soal barang, ketik saja "cek stok [nama barang]" di sini!';
      } else if (isAskDenda) {
        botResponse = 'Jika Kakak melampaui Target Tanggal Pengembalian, sistem otomatis mengalikan jumlah telat (hari) dengan "Tarif Harga Alat" sebagai **Denda Penalti**! Pastikan kembalikan tepat waktu ya agar tidak kena denda. 🚨';
      } else if (isAskPrice) {
        botResponse = 'Pinjaman Fasilitas di sini dasar nya adalah **GRATIS 100%** alias tidak dipungut biaya ya! Nominal "Harga" yang tertera di barang hanyalah patokan untuk denda jika kakak terlambat mengembalikannya. 💸';
      } else if (isAskRole) {
        botResponse = 'Di sistem ini:\n1. **Admin** mengurus data tim dan log audit\n2. **Petugas** menyetujui pinjaman dan mengeksekusi pengembalian barang\n3. **Peminjam** mengajukan alat dari katalog.';
      } else if (isThanking) {
        botResponse = 'Sama-sama kak! Kalau butuh bantuan yang lain, tanya / ketik saja di sini ya. Selamat beraktivitas! 🚀';
      } else if (isHowToPinjam) {
        botResponse = 'Gampang banget!\n1. Buka Tab "Katalog".\n2. Tap pada gambar/tulisan alat yang kamu inginkan.\n3. Masukkan durasi hari.\n4. Tekan "Ajukan Peminjaman".\nSetelah itu, temui Petugas ya! 📝';
      } else if (isHowToKembali) {
        botResponse = 'Untuk mengembalikan pinjaman, cukup bawa fisik alatnya ke Petugas Gudang (yang ada di sekre/ruang IT). Petugas yang akan mengeklik tombol lunas dari komputernya! 📦';
      } else if (isJoking) {
        botResponse = 'Aduh, terima kasih banyak pujiannya! 🤖💡 Saya akan selalu siap melayani pertanyaan seputar gudang 24/7 non-stop.';
      } else if (isAskKategori) {
        const kats = [...new Set(alats.map(a => a.kategori?.nama_kategori))].filter(Boolean);
        botResponse = kats.length > 0 
          ? `Di fasilitas ini, alat dikelompokkan ke kategori:\n🎟️ ${kats.join('\n🎟️ ')}\n\nKetik nama kategorinya untuk mencari!`
          : 'Belum ada kategori yang didaftarkan.';
      } else if (isAskStok || msg.includes('cari') || msg.includes('punya') || msg.includes('ada')) {
        const cleanMsg = msg.replace(/[^\w\s]/gi, ''); 
        const stopWords = ['ada','berapa','stok','cari','apakah','punya','nya','masih','msih','dong','sih','min','kak','bang','minjam','alat'];
        const words = cleanMsg.split(' ').filter(w => w.length > 1 && !stopWords.includes(w));
        let foundAlats = [];
        
        if (words.length > 0) {
            foundAlats = alats.filter(a => 
              words.some(w => a.nama_alat.toLowerCase().includes(w) || a.kategori?.nama_kategori?.toLowerCase().includes(w) || (a.deskripsi && a.deskripsi.toLowerCase().includes(w)))
            );
        } else {
            botResponse = 'Tentu, sebutkan nama alat spesifiknya. Contoh: "Cek stok kamera" atau "stok obeng"';
        }

        if (!botResponse && foundAlats && foundAlats.length > 0) {
           const info = foundAlats.slice(0, 4).map(f => `👉 **${f.nama_alat}** (Tersedia: ${f.stok} unit)`).join('\n');
           botResponse = `Saya menemukan beberapa alat yang cocok:\n\n${info}\n\nSilakan langsung ke halaman Katalog untuk melakukan peminjaman!`;
           if (foundAlats.length > 4) botResponse += `\n...dan ${foundAlats.length - 4} barang lainnya yang ada.`;
        } else if (!botResponse) {
           botResponse = 'Waduh sayang sekali, setelah saya telusuri di gudang, sepertinya tidak ada alat yang cocok dengan nama/kata kunci tersebut. 💔';
        }
      } else {
        botResponse = 'Maaf kak, saya kurang mengerti kalimatnya.\nCoba tanya:\n- "gimana cara pinjam"\n- "stok laptop apa saja"\n- "harga denda"\n- "peran petugas"';
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 850); 
  };

  const getStoredImage = (img) => {
    if (img && img.startsWith('http')) return img;
    if (img) return `http://127.0.0.1:8000/${img}`;
    return 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=600';
  };

  return (
    <div className="app-container">
      <nav className="navbar glass-panel" style={{ borderRadius: '0 0 24px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Package color="var(--accent)" />
          <h2 style={{ margin: 0, fontWeight: 600, letterSpacing: '-0.5px' }}>PakaiAja</h2>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="nav-right">
           <div style={{ display: 'flex', gap: '8px', marginRight: '20px', background: 'rgba(255,255,255,0.03)', padding: '6px', borderRadius: '14px', border: '1px solid var(--glass-border)' }} className="tab-container">
              {tabs.filter(t => t.roles.includes(user.role)).map(tab => (
                 <button 
                   key={tab.id}
                   className={`glass-button ${activeTab === tab.id ? 'active-tab' : ''}`}
                   style={{ 
                      width: 'auto', 
                      padding: '8px 18px', 
                      border: 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '0.9rem',
                      fontWeight: activeTab === tab.id ? '600' : '400',
                      background: activeTab === tab.id ? 'var(--accent)' : 'transparent',
                      color: activeTab === tab.id ? '#fff' : 'inherit',
                      boxShadow: activeTab === tab.id ? '0 4px 12px rgba(99, 102, 241, 0.4)' : 'none'
                   }}
                   onClick={() => setActiveTab(tab.id)}
                 >
                   {tab.icon}
                   {tab.label}
                 </button>
              ))}
           </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', borderLeft: '1px solid var(--glass-border)', paddingLeft: '16px' }} className="user-info">
            <span style={{ fontWeight: 500 }}>{user.username}</span>
            <span className="badge primary" style={{textTransform:'capitalize'}}>{user.role}</span>
          </div>
          <button 
            className="glass-button" 
            style={{ width: 'auto', padding: '8px' }}
            onClick={handleLogout}
          >
            <LogOut size={16} color="var(--danger)" />
          </button>
        </div>
      </nav>

      <main className="main-content">
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <Loader2 className="animate-spin" size={48} color="var(--accent)" />
          </div>
        ) : (
          <div className="animate-slide-up" style={{ width: '100%' }}>
            {activeTab === 'katalog' && (
              <div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }} className="search-header-container">
                    <div>
                        <h1 style={{ fontSize: '2rem', fontWeight: 600 }}>Katalog Alat</h1>
                        <p style={{ color: 'var(--text-secondary)' }}>Daftar alat yang tersedia untuk dipinjam.</p>
                    </div>
                    <div style={{ position: 'relative', width: '300px' }} className="search-input-wrapper">
                        <Search style={{ position: 'absolute', top: 10, left: 12, color: 'var(--text-secondary)' }} size={20} />
                        <input 
                            type="text" 
                            className="glass-input" 
                            placeholder="Cari alat atau kategori..." 
                            style={{ paddingLeft: 40 }}
                            value={searchAlat}
                            onChange={e => setSearchAlat(e.target.value)}
                        />
                    </div>
                 </div>
                 
                 <div className="grid-cards">
                  {alats.filter(a => (a.nama_alat || '').toLowerCase().includes((searchAlat || '').toLowerCase()) || (a.kategori?.nama_kategori || '').toLowerCase().includes((searchAlat || '').toLowerCase())).map((alat) => (
                    <div 
                      key={alat.id_alat} 
                      className="card glass-panel" 
                      style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', cursor: 'pointer' }}
                      onClick={() => setSelectedAlat(alat)}
                    >
                      <div style={{ height: '200px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderBottom: '1px solid var(--glass-border)' }}>
                         <img src={getStoredImage(alat.gambar)} alt={alat.nama_alat} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }} />
                      </div>
                      
                      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                          <h3 className="card-title" style={{margin:0}}>{alat.nama_alat}</h3>
                          <span className={`badge ${alat.stok > 0 ? 'success' : 'danger'}`}>Stok: {alat.stok}</span>
                        </div>
                        <div style={{ fontWeight: 600, color: 'var(--accent)', marginBottom: '0.5rem' }}>{formatRupiah(alat.harga)} <span style={{ fontSize: '0.75rem', color:'var(--text-secondary)' }}>/hari</span></div>
                        <p className="card-desc" style={{flex: 1, minHeight: '40px'}}>{alat.deskripsi}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                           <span className="badge">{alat.kategori?.nama_kategori}</span>
                           {user.role === 'peminjam' && (
                             <button 
                              className="glass-button primary" 
                              style={{ width: 'auto', padding: '6px 16px' }}
                              onClick={(e) => { e.stopPropagation(); handlePinjam(alat.id_alat); }}
                              disabled={alat.stok < 1}
                             >
                               Pinjam
                             </button>
                           )}
                        </div>
                      </div>
                    </div>
                  ))}
                 </div>
              </div>
            )}

            {activeTab === 'peminjaman' && (
              <div className="glass-panel" style={{ padding: '2rem' }} id="print-area">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                   <h3>Riwayat Transaksi Peminjaman</h3>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {peminjamans.map(p => (
                    <div key={p.id_peminjaman} className="glass-panel" style={{ padding: '1.25rem 1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{p.alat?.nama_alat}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{formatDate(p.tanggal_pinjam)} - {formatDate(p.tanggal_kembali)}</div>
                          {['admin', 'petugas'].includes(user.role) && <p style={{ margin: '4px 0 0' }}>Peminjam: <span style={{color:'var(--accent)', fontWeight:500}}>{p.user?.username}</span></p>}
                        </div>
                        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center' }}>
                           <span className={`badge ${p.status === 'disetujui' ? 'primary' : p.status === 'dikembalikan' ? 'success' : p.status === 'ditolak' ? 'danger' : 'warning'}`}>
                              {p.status.toUpperCase()}
                           </span>
                           {p.pengembalian && (
                              <span style={{ fontSize:'0.8rem', color: '#ff6b6b', marginTop: '8px', fontWeight:600 }}>Denda: {p.pengembalian.denda > 0 ? formatRupiah(p.pengembalian.denda) : '-'}</span>
                           )}
                        </div>
                      </div>

                      {(user.role === 'petugas' || (user.role === 'peminjam' && ['disetujui', 'dikembalikan'].includes(p.status))) && (
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }} className="no-print">
                          {p.status === 'pending' && user.role === 'petugas' && (
                            <>
                              <button className="glass-button success" onClick={() => updateStatusPeminjaman(p.id_peminjaman, 'disetujui')}><span style={{color:'inherit'}}>Setujui</span></button>
                              <button className="glass-button danger" onClick={() => updateStatusPeminjaman(p.id_peminjaman, 'ditolak')}><span style={{color:'inherit'}}>Tolak</span></button>
                            </>
                          )}
                          {p.status === 'disetujui' && !p.pengembalian && user.role === 'petugas' && (
                            <button className="glass-button primary" onClick={() => handlePengembalian(p.id_peminjaman)}><span style={{color:'inherit'}}>Proses Kembali</span></button>
                          )}
                          {['disetujui', 'dikembalikan'].includes(p.status) && ['petugas', 'peminjam'].includes(user.role) && (
                            <button className="glass-button" style={{ border: '1px solid rgba(255,255,255,0.3)', width: 'auto' }} onClick={() => handlePrintInvoice(p)}>
                               <Printer size={16} /> {p.status === 'disetujui' ? 'Cetak Nota Pinjam' : 'Cetak Nota Kembali'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'none' }}>
                   <style>{`
                      @media print {
                         body * { visibility: hidden; }
                         ${invoiceToPrint ? `
                            #invoice-only-area, #invoice-only-area * { visibility: visible; }
                            #invoice-only-area { position: absolute; left: 0; top: 0; width: 100%; border: none; background: white; color: black; z-index: 99999; }
                         ` : `
                            #print-area, #print-area * { visibility: visible; }
                            #print-area { position: absolute; left: 0; top: 0; width: 100%; border: none; box-shadow: none; background: white; color: black; }
                         `}
                         .no-print { display: none !important; }
                         .badge { border: 1px solid black; background: transparent !important; color: black !important; }
                      }
                   `}</style>
                </div>
              </div>
            )}

            {activeTab === 'alat' && ['admin', 'petugas'].includes(user.role) && (
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }} className="search-header-container">
                   <h3>Manajemen Alat</h3>
                   <button className="glass-button primary" onClick={() => openAlatModal()} style={{ width: 'auto', padding: '8px 16px' }}>
                      <Package size={16} /> Tambah Alat
                   </button>
                </div>
                
                <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: '60px' }}>Preview</th>
                      <th>Nama Alat</th>
                      <th>Kategori</th>
                      <th>Stok</th>
                      <th>Harga</th>
                      <th style={{textAlign: 'right'}}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alats.map(a => (
                      <tr key={a.id_alat}>
                        <td style={{ padding: '8px' }}>
                           <div style={{ width: '50px', height: '50px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)' }}>
                              <img src={getStoredImage(a.gambar)} alt={a.nama_alat} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
                           </div>
                        </td>
                        <td style={{ fontWeight: 500 }}>{a.nama_alat}</td>
                        <td><span className="badge">{a.kategori?.nama_kategori}</span></td>
                        <td><span className={`badge ${a.stok > 0 ? 'success' : 'danger'}`}>{a.stok}</span></td>
                        <td style={{ fontWeight: 500 }}>{formatRupiah(a.harga)}</td>
                        <td style={{ verticalAlign: 'middle' }}>
                           <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', alignItems: 'center' }}>
                             <button className="glass-button" onClick={() => openAlatModal(a)} style={{ padding: '6px', width: 'auto' }}><Edit2 size={14}/></button>
                             <button className="glass-button danger" onClick={() => deleteAlat(a.id_alat)} style={{ padding: '6px', width: 'auto', border: 'transparent' }}><Trash2 size={14}/></button>
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
               </div>
              </div>
            )}

            {activeTab === 'users' && user.role === 'admin' && (
               <div className="glass-panel" style={{ padding: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }} className="search-header-container">
                   <h3>Kelola User & Petugas</h3>
                   <div style={{ display: 'flex', gap: '1rem', width: '100%' }} className="search-input-wrapper">
                     <div style={{ position: 'relative', flex: 1 }}>
                        <Search style={{ position: 'absolute', top: 10, left: 12, color: 'var(--text-secondary)' }} size={16} />
                        <input 
                            type="text" 
                            className="glass-input" 
                            placeholder="Cari username..." 
                            style={{ paddingLeft: 36, padding: '8px 8px 8px 36px', height: '40px' }}
                            value={searchUser}
                            onChange={e => setSearchUser(e.target.value)}
                        />
                     </div>
                     <button className="glass-button primary" onClick={() => openUserModal()} style={{ width: 'auto', padding: '8px 16px', height: '40px', whiteSpace: 'nowrap' }}>
                        <Plus size={16} /> Tambah User
                     </button>
                   </div>
                </div>
                
                <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th style={{textAlign: 'right'}}>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.filter(u => (u.username || '').toLowerCase().includes((searchUser || '').toLowerCase())).map(u => (
                      <tr key={u.id_user}>
                        <td>{u.username}</td>
                        <td>{u.email}</td>
                        <td>
                           <span className={`badge ${u.role === 'admin' ? 'danger' : u.role === 'petugas' ? 'success' : 'primary'}`}>
                             {u.role}
                           </span>
                        </td>
                        <td style={{ verticalAlign: 'middle' }}>
                           <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                             <button className="glass-button" onClick={() => openUserModal(u)} style={{ padding: '6px', width: 'auto' }}><Edit2 size={14}/></button>
                             {user.id_user !== u.id_user && (
                               <button className="glass-button danger" onClick={() => deleteUser(u.id_user)} style={{ padding: '6px', width: 'auto', border:'none' }}><Trash2 size={14}/></button>
                             )}
                           </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
               </div>
              </div>
            )}

            {activeTab === 'logs' && user.role === 'admin' && (
              <div className="glass-panel" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }} className="search-header-container">
                   <h3>Log Aktivitas Sistem</h3>
                </div>
                <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th style={{width: '200px'}}>Waktu</th>
                      <th style={{width: '150px'}}>User</th>
                      <th>Deskripsi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.length === 0 ? (
                       <tr><td colSpan="3" style={{ textAlign:'center', padding:'2rem' }}>Belum ada log aktivitas tercatat.</td></tr>
                    ) : logs.map(l => (
                      <tr key={l.id_login || Math.random()}>
                        <td style={{ whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>{new Date(l.waktu).toLocaleString('id-ID')}</td>
                        <td><span className="badge primary">{l.user?.username || 'Sistem'}</span></td>
                        <td>{l.deskripsi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* INVOICE TEMPLATE (HIDDEN EXCEPT ON PRINT) */}
      {invoiceToPrint && (
         <div id="invoice-only-area" style={{ background: 'white', color: '#000', padding: '40px', fontFamily: '"Inter", system-ui, -apple-system, sans-serif', display: 'none', maxWidth: '800px', margin: '0 auto', minHeight: '100vh', lineHeight: '1.6' }} className="print-visible">
            <style>{`@media print { .print-visible { display: block !important; } }`}</style>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '3px solid #000', paddingBottom: '20px', marginBottom: '30px' }}>
               <div>
                   <h1 style={{ margin: '0 0 8px 0', fontSize: '28px', letterSpacing: '-0.5px', fontWeight: '800' }}>PAKAI-AJA</h1>
                   <p style={{ margin: 0, fontSize: '15px', color: '#000', fontWeight: '600' }}>Fasilitas Inventaris Sekolah</p>
                   <p style={{ margin: 0, fontSize: '15px', color: '#000' }}>Telp: (021) 123-4567</p>
               </div>
               <div style={{ textAlign: 'right' }}>
                   <h2 style={{ margin: '0 0 8px 0', fontSize: '22px', color: '#000', fontWeight: '800', textTransform: 'uppercase' }}>
                       {invoiceToPrint.pengembalian ? 'BUKTI KEMBALI' : 'BUKTI PEMINJAMAN'}
                   </h2>
                   <p style={{ margin: 0, fontSize: '15px', fontWeight: 'bold' }}>ID Trx: #{invoiceToPrint.id_peminjaman}</p>
                   <p style={{ margin: 0, fontSize: '14px' }}>Cetak: {new Date().toLocaleString('id-ID')}</p>
               </div>
            </div>

            <div style={{ marginBottom: '40px', padding: '20px', border: '2px solid #000', borderRadius: '8px' }}>
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                     <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#000', fontWeight: '600', textTransform: 'uppercase' }}>Nama Peminjam</p>
                     <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>{invoiceToPrint.user?.username}</p>
                  </div>
                  <div>
                     <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#000', fontWeight: '600', textTransform: 'uppercase' }}>Unit Barang</p>
                     <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>{invoiceToPrint.alat?.nama_alat}</p>
                  </div>
                  <div>
                     <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#000', fontWeight: '600', textTransform: 'uppercase' }}>Tgl. Mulai Pinjam</p>
                     <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>{formatDate(invoiceToPrint.tanggal_pinjam)}</p>
                  </div>
                  <div>
                     <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#000', fontWeight: '600', textTransform: 'uppercase' }}>Tgl. Target Selesai</p>
                     <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>{formatDate(invoiceToPrint.tanggal_kembali)}</p>
                  </div>
               </div>
            </div>

            <div style={{ marginBottom: '40px' }}>
               <h3 style={{ fontSize: '16px', color: '#000', fontWeight: 'bold', borderBottom: '2px dashed #000', paddingBottom: '8px', marginBottom: '16px', textTransform: 'uppercase' }}>
                  RINCIAN BIAYA TRANSAKSI
               </h3>
               
               {invoiceToPrint.pengembalian ? (() => {
                  const dayDiff = Math.ceil((new Date(invoiceToPrint.tanggal_kembali) - new Date(invoiceToPrint.tanggal_pinjam)) / (1000 * 60 * 60 * 24)) || 1;
                  const totalSewaDasar = dayDiff * invoiceToPrint.alat?.harga;
                  
                  const targetDate = new Date(invoiceToPrint.tanggal_kembali);
                  const actualDate = new Date(invoiceToPrint.pengembalian?.tanggal_kembali);
                  const latenessDays = Math.max(0, Math.ceil((actualDate - targetDate) / (1000 * 60 * 60 * 24)));
                  const denda = Number(invoiceToPrint.pengembalian?.denda || 0);
                  const totalAkhir = totalSewaDasar + denda;

                  return (
                  <div style={{ fontSize: '16px', fontWeight: '500' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span>Waktu Aktual Dikembalikan:</span>
                        <strong style={{ fontSize: '18px' }}>{formatDate(invoiceToPrint.pengembalian?.tanggal_kembali)}</strong>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span>Biaya Sewa ({dayDiff} Hari x {formatRupiah(invoiceToPrint.alat?.harga)}):</span>
                        <span style={{ fontWeight: 'bold' }}>{formatRupiah(totalSewaDasar)}</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span>Denda Keterlambatan {latenessDays > 0 ? `(Telat ${latenessDays} Hari x ${formatRupiah(invoiceToPrint.alat?.harga)})` : ''}:</span>
                        <span style={{ fontWeight: 'bold' }}>{formatRupiah(denda)}</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '3px solid #000', borderBottom: '3px double #000', marginTop: '16px', fontSize: '22px', fontWeight: '900' }}>
                        <span>TOTAL KESELURUHAN:</span>
                        <span>{formatRupiah(totalAkhir)}</span>
                     </div>
                  </div>
               )})() : (() => {
                  const dayDiff = Math.ceil((new Date(invoiceToPrint.tanggal_kembali) - new Date(invoiceToPrint.tanggal_pinjam)) / (1000 * 60 * 60 * 24)) || 1;
                  const totalSewaDasar = dayDiff * invoiceToPrint.alat?.harga;
                  
                  return (
                  <div style={{ fontSize: '16px', fontWeight: '500' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span>Harga Sewa Tarif Per Hari:</span>
                        <span style={{ fontWeight: 'bold' }}>{formatRupiah(invoiceToPrint.alat?.harga)}</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                        <span>Durasi Sewa:</span>
                        <span style={{ fontWeight: 'bold' }}>{dayDiff} Hari</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '2px dashed #000', borderBottom: '3px solid #000', marginBottom: '20px', fontSize: '20px', fontWeight: '800' }}>
                        <span>TOTAL BIAYA SEWA:</span>
                        <span>{formatRupiah(totalSewaDasar)}</span>
                     </div>
                     <div style={{ borderLeft: '5px solid #000', paddingLeft: '20px' }}>
                        <p style={{ margin: '0 0 8px 0', fontWeight: '900', fontSize: '16px' }}>Syarat & Ketentuan Alat:</p>
                        <div style={{ color: '#000', fontSize: '15px', lineHeight: '1.8', fontWeight: '500' }}>
                           1. Harap kembalikan barang tepat waktu pada target (<strong>{formatDate(invoiceToPrint.tanggal_kembali)}</strong>).<br/>
                           2. Keterlambatan pengembalian akan memicu Penalti Denda otomatis sebesar <strong>{formatRupiah(invoiceToPrint.alat?.harga)} per hari telat</strong> di luar biaya sewa di atas.
                        </div>
                     </div>
                  </div>
               )})()}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '80px', padding: '0 40px' }}>
               <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '15px', fontWeight: '600', marginBottom: '70px', color: '#000' }}>Peminjam,</p>
                  <div style={{ borderBottom: '2px solid #000', width: '200px', margin: '0 auto', paddingBottom: '4px' }}>
                     <strong style={{ fontSize: '16px' }}>{invoiceToPrint.user?.username}</strong>
                  </div>
               </div>
               <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '15px', fontWeight: '600', marginBottom: '70px', color: '#000' }}>Penanggung Jawab,</p>
                  <div style={{ borderBottom: '2px solid #000', width: '200px', margin: '0 auto', paddingBottom: '4px' }}>
                     <strong style={{ fontSize: '16px' }}>{user.username}</strong>
                  </div>
               </div>
            </div>

            <div style={{ marginTop: '60px', textAlign: 'center', fontSize: '14px', color: '#000', fontStyle: 'italic', borderTop: '2px dashed #000', paddingTop: '16px', fontWeight: '600' }}>
               * Bukti cetak ini diterbitkan secara otomatis oleh Sistem PakaiAja. Simpan dokumen ini dengan aman.
            </div>
         </div>
      )}

      {/* MODAL DETAIL ALAT */}
      {selectedAlat && (
        <div className="modal-overlay" onClick={() => setSelectedAlat(null)} style={{ padding: '20px' }}>
          <div className="modal-content glass-panel" style={{ maxWidth: '600px', width: '100%', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }} onClick={e => e.stopPropagation()}>
             <div style={{ height: '320px', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '1.5rem', position: 'relative', borderBottom: '1px solid var(--glass-border)' }}>
                <img src={getStoredImage(selectedAlat.gambar)} alt={selectedAlat.nama_alat} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.3))' }} />
                <button className="glass-button" style={{ position: 'absolute', top: '15px', right: '15px', width: '40px', height: '40px', padding: 0, borderRadius: '20px', background: 'rgba(0,0,0,0.6)', border: 'none', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center' }} onClick={() => setSelectedAlat(null)}>
                   <X size={20}/>
                </button>
             </div>
             <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                     <h2 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 600 }}>{selectedAlat.nama_alat}</h2>
                     <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span className="badge primary">{selectedAlat.kategori?.nama_kategori}</span>
                        <span style={{ fontWeight: 600, color: 'var(--accent)' }}>{formatRupiah(selectedAlat.harga)} <span style={{ fontSize: '0.75rem', fontWeight:'normal', color:'rgba(255,255,255,0.6)' }}>/ hari (Denda)</span></span>
                     </div>
                  </div>
                  <span className={`badge ${selectedAlat.stok > 0 ? 'success' : 'danger'}`} style={{ fontSize: '1.1rem', padding: '8px 16px' }}>Stok Tersedia: {selectedAlat.stok}</span>
                </div>
                
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Deskripsi Spesifikasi</h4>
                <p style={{ color: 'var(--text-primary)', lineHeight: '1.6', marginBottom: '2rem', fontSize: '1rem' }}>{selectedAlat.deskripsi}</p>
                
                {user.role === 'peminjam' && (
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                     <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <label style={{ fontSize: '1.05rem', fontWeight: 500 }}>Tentukan Lama Pinjam:</label>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                           <input type="number" min="1" max="30" value={lamaPinjam} onChange={e => setLamaPinjam(e.target.value)} className="glass-input" style={{ width: '80px', textAlign: 'center', fontWeight: 'bold' }} />
                           <span style={{ color: 'var(--text-secondary)' }}>Hari</span>
                        </div>
                     </div>
                     <button 
                         className="glass-button primary" 
                         onClick={() => { handlePinjam(selectedAlat.id_alat); setSelectedAlat(null); }} 
                         style={{ padding: '14px', fontSize: '1.1rem', width: '100%' }}
                         disabled={selectedAlat.stok < 1 || lamaPinjam < 1}
                     >
                         {selectedAlat.stok > 0 ? `Ajukan ${lamaPinjam} Hari Sekarang` : 'Stok Habis'}
                     </button>
                  </div>
                )}
             </div>
          </div>
        </div>
      )}

      {/* MODAL ALAT (CRUD) */}
      {showAlatModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
               <h3>{alatForm.id_alat ? 'Edit Alat' : 'Tambah Alat'}</h3>
               <X style={{cursor: 'pointer'}} onClick={() => setShowAlatModal(false)} />
            </div>
            <form onSubmit={saveAlat}>
               <div className="form-group">
                 <label>Nama Alat</label>
                 <input type="text" className="glass-input" required value={alatForm.nama_alat} onChange={e => setAlatForm({...alatForm, nama_alat: e.target.value})} />
               </div>
               <div className="form-group">
                 <label>Kategori</label>
                 <select className="glass-input" required value={alatForm.id_kategori} onChange={e => setAlatForm({...alatForm, id_kategori: e.target.value})}>
                    <option value="">-- Pilih --</option>
                    {kategoris.map(k => <option key={k.id_kategori} value={k.id_kategori}>{k.nama_kategori}</option>)}
                 </select>
               </div>
               <div style={{ display: 'flex', gap: '1rem' }}>
                 <div className="form-group" style={{ flex: 1 }}>
                   <label>Stok</label>
                   <input type="number" min="0" className="glass-input" required value={alatForm.stok} onChange={e => setAlatForm({...alatForm, stok: e.target.value})} />
                 </div>
                 <div className="form-group" style={{ flex: 1 }}>
                   <label>Harga / Denda per Hari (Rp)</label>
                   <input type="number" min="0" className="glass-input" required value={alatForm.harga} onChange={e => setAlatForm({...alatForm, harga: e.target.value})} />
                 </div>
               </div>
               <div className="form-group">
                 <label>Gambar Alat (Opsional)</label>
                 {alatForm.id_alat && !alatForm.gambar && <div style={{ marginBottom: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Biarkan kosong jika tidak ingin mengganti gambar saat ini.</div>}
                 <input type="file" accept="image/*" className="glass-input" onChange={e => setAlatForm({...alatForm, gambar: e.target.files[0]})} style={{ padding: '8px' }} />
               </div>
               <div className="form-group">
                 <label>Deskripsi</label>
                 <textarea className="glass-input" value={alatForm.deskripsi} onChange={e => setAlatForm({...alatForm, deskripsi: e.target.value})}></textarea>
               </div>
               <button type="submit" className="glass-button primary">Simpan Data Alat</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL USER / PETUGAS */}
      {showUserModal && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
               <h3>{userForm.id_user ? 'Edit User' : 'Tambah User'}</h3>
               <X style={{cursor: 'pointer'}} onClick={() => setShowUserModal(false)} />
            </div>
            <form onSubmit={saveUser}>
               <div className="form-group">
                 <label>Username</label>
                 <input type="text" className="glass-input" required value={userForm.username} onChange={e => setUserForm({...userForm, username: e.target.value})} />
               </div>
               <div className="form-group">
                 <label>Email</label>
                 <input type="email" className="glass-input" required value={userForm.email} onChange={e => setUserForm({...userForm, email: e.target.value})} />
               </div>
               <div className="form-group">
                 <label>Role</label>
                 <select className="glass-input" required value={userForm.role} onChange={e => setUserForm({...userForm, role: e.target.value})}>
                    <option value="peminjam">Peminjam</option>
                    <option value="petugas">Petugas</option>
                    <option value="admin">Administrator</option>
                 </select>
               </div>
               <div className="form-group">
                 <label>Password {userForm.id_user && '(Kosongkan jika tidak ingin ganti)'}</label>
                 <input type="password" minLength="6" className="glass-input" required={!userForm.id_user} value={userForm.password} onChange={e => setUserForm({...userForm, password: e.target.value})} />
               </div>
               <button type="submit" className="glass-button primary">Simpan Akun</button>
            </form>
          </div>
        </div>
      )}

      {/* BOT WIDGET */}
      <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999 }}>
         {chatOpen ? (
            <div className="glass-panel chatbot-widget" style={{ width: '350px', height: '480px', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', backdropFilter: 'blur(30px)' }}>
               <div style={{ background: 'var(--accent)', padding: '1rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                     <MessageSquare size={20} />
                     <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>PakaiAja AI Bot</h3>
                  </div>
                  <X style={{ cursor: 'pointer' }} onClick={() => setChatOpen(false)} size={18} />
               </div>
               <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem', background: 'rgba(255,255,255,0.03)' }}>
                  {chatMessages.map((m, i) => (
                     <div key={i} style={{ alignSelf: m.sender === 'bot' ? 'flex-start' : 'flex-end', background: m.sender === 'bot' ? 'rgba(255,255,255,0.08)' : 'var(--accent)', color: 'var(--text-primary)', padding: '0.8rem 1rem', borderRadius: m.sender === 'bot' ? '0 1rem 1rem 1rem' : '1rem 0 1rem 1rem', maxWidth: '85%', fontSize: '0.9rem', border: '1px solid var(--glass-border)', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                       {m.text}
                     </div>
                  ))}
                  <div ref={chatEndRef} />
               </div>
               <form style={{ display: 'flex', padding: '0.8rem', background: 'rgba(255,255,255,0.05)', borderTop: '1px solid var(--glass-border)' }} onSubmit={handleChat}>
                  <input type="text" className="glass-input" style={{ flex: 1, borderTopRightRadius: 0, borderBottomRightRadius: 0, borderRight: 'none', height: '44px' }} placeholder="Tanya stok kamera..." value={chatInput} onChange={e => setChatInput(e.target.value)} />
                  <button type="submit" className="glass-button primary" style={{ width: 'auto', padding: '0 1rem', borderTopLeftRadius: 0, borderBottomLeftRadius: 0, height: '44px' }}>
                     <Send size={18} />
                  </button>
               </form>
            </div>
         ) : (
            <button className="glass-button primary" style={{ width: '60px', height: '60px', borderRadius: '30px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 25px rgba(var(--accent-rgb),0.4)' }} onClick={() => setChatOpen(true)}>
               <MessageSquare size={28} />
            </button>
         )}
      </div>

    </div>
  );
}
