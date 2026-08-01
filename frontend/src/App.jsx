import React from 'react';
import './App.css'; // <-- Tambahkan baris impor ini
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Import Komponen Utama
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Import Halaman Utama
import Home from './pages/Home';
import Events from './pages/Events';
import DetailEvent from './pages/DetailEvent';
import Articles from './pages/Articles';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="bg-slate-950 text-slate-100 min-h-screen font-sans antialiased selection:bg-cyan-500 selection:text-slate-950">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<DetailEvent />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            
            {/* Proteksi Dashboard Admin Terotentikasi */}
            <Route path="/admin" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;