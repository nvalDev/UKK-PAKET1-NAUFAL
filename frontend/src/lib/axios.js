import axios from 'axios';

// Gunakan relative path /api agar Vite Proxy menyambungkannya ke Laravel
// Ini 100% menghilangkan isu CORS dan session cross-domain loop!
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  },
  withCredentials: true // Tetap pakai ini untuk session auth cookie
});

// Interceptor untuk proteksi 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const user = localStorage.getItem('user');
      // Minimalisir loop: Cuma dispatch kalau statusnya masih nempel di localStorage
      if (user) {
        localStorage.removeItem('user');
        window.dispatchEvent(new Event('auth-error'));
      }
    }
    return Promise.reject(error);
  }
);

export default api;
