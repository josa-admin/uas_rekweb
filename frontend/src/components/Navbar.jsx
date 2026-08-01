import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import NotificationBell from './NotificationBell';

const Navbar = () => {
  const { admin, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/events', label: 'Jadwal Konser' },
    { to: '/articles', label: 'Berita Musik' },
    { to: '/about', label: 'Tentang Kami' },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="px-4 sm:px-6 py-4 flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="text-xl sm:text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent flex-shrink-0">
          KONSER<span className="text-white">JOGJA</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-5 font-medium text-sm text-slate-300">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`hover:text-cyan-400 transition ${isActive(link.to) ? 'text-cyan-400' : ''}`}
            >
              {link.label}
            </Link>
          ))}

          <NotificationBell />

          {admin ? (
            <div className="flex items-center gap-3">
              <Link
                to="/admin"
                className="bg-cyan-500/10 text-cyan-400 px-3 py-1.5 rounded-md border border-cyan-500/20 hover:bg-cyan-500/20 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="text-red-400 hover:text-red-300 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition shadow-md shadow-blue-600/20"
            >
              Admin Area
            </Link>
          )}
        </div>

        {/* Mobile Right Side */}
        <div className="flex md:hidden items-center gap-2">
          <NotificationBell />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-slate-300 hover:text-white transition rounded-lg hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium py-2 px-3 rounded-lg transition ${
                isActive(link.to)
                  ? 'text-cyan-400 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="border-t border-slate-800 pt-3 mt-1 flex flex-col gap-2">
            {admin ? (
              <>
                <Link
                  to="/admin"
                  onClick={() => setMenuOpen(false)}
                  className="bg-cyan-500/10 text-cyan-400 text-sm font-bold px-3 py-2 rounded-lg border border-cyan-500/20 hover:bg-cyan-500/20 text-center transition"
                >
                  Dashboard Admin
                </Link>
                <button
                  onClick={() => { logout(); navigate('/'); setMenuOpen(false); }}
                  className="text-red-400 hover:text-red-300 text-sm font-bold py-2 text-center transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-4 py-2 rounded-lg transition text-center shadow-md shadow-blue-600/20"
              >
                Admin Area
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;