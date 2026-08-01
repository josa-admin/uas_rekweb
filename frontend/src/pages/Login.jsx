import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await login(email, password);
      if (data.success) {
        navigate('/admin');
      } else {
        setError(data.message || 'Login gagal.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi gangguan koneksi server.');
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800/80 p-8 rounded-3xl w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-black text-white text-center mb-1">Gubernur Musik Area</h2>
        <p className="text-xs text-slate-500 text-center mb-6">Silakan login sebagai administrator untuk mengelola event.</p>

        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl mb-4 text-center">{error}</div>}

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1.5">Email Administrator</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition" placeholder="admin@konserjogja.com" />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1.5">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-cyan-500 transition" placeholder="••••••••" />
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold p-3 rounded-xl transition shadow-lg shadow-blue-600/20">Autentikasi Sekarang</button>
      </form>
    </div>
  );
};

export default Login;
export { Login };