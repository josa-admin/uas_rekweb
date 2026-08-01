import React, { useState, useEffect } from 'react';
import API from '../services/api';
import EventCard from '../components/EventCard';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await API.get('/events');
        setEvents(res.data.data.slice(0, 4)); // Ambil 4 event terbaru
        const featured = res.data.data.find(e => e.status === 'Upcoming');
        if (featured) setBanner(featured);
      } catch (err) { console.error(err); }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-slate-950 text-white min-h-screen pb-16">
      {/* Hero Section / Featured Banner */}
      <div className="relative bg-gradient-to-b from-blue-900/40 via-slate-950 to-slate-950 px-4 sm:px-8 py-16 sm:py-20 text-center flex flex-col items-center justify-center border-b border-slate-900">
        <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl sm:text-4xl md:text-6xl font-black max-w-4xl leading-tight mb-6">
          Temukan Panggung Musik <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Terbesar &amp; Tergokil</span> Di Jogja
        </motion.h1>
        <p className="text-slate-400 max-w-xl text-sm md:text-base mb-8 px-2">Informasi panggung gigs independen, festival raksasa, hingga showcase intim musisi kesayanganmu di kota Yogyakarta secara komprehensif.</p>
        <Link to="/events" className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold px-6 sm:px-8 py-3.5 rounded-full transition shadow-lg shadow-cyan-500/20 transform hover:scale-105 duration-200">
          Jelajahi Konser Sekarang 🚀
        </Link>
      </div>

      {/* Featured Banner Display */}
      {banner && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12">
          <h2 className="text-xl font-black mb-4 sm:mb-6 tracking-wide text-cyan-400 uppercase">⚡ Event Unggulan Minggu Ini</h2>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/20">
            <img
              src={banner.poster_url}
              alt={banner.nama_event}
              className="w-full md:w-72 lg:w-80 h-64 sm:h-80 md:h-96 object-cover rounded-2xl shadow-xl border border-slate-800 flex-shrink-0"
            />
            <div className="flex flex-col h-full justify-between w-full">
              <div>
                <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/20">{banner.jenis_event}</span>
                <h3 className="text-xl sm:text-2xl md:text-4xl font-extrabold text-white mt-4 mb-2">{banner.nama_event}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">{banner.deskripsi}</p>
                <div className="text-sm space-y-1.5 text-slate-300">
                  <p>📍 <strong>Venue:</strong> {banner.venue}</p>
                  <p>📅 <strong>Tanggal:</strong> {new Date(banner.tanggal_event).toLocaleDateString('id-ID', { dateStyle: 'full' })}</p>
                </div>
              </div>
              <Link to={`/events/${banner.id}`} className="mt-6 bg-slate-800 hover:bg-slate-700 text-white font-bold px-6 py-3 rounded-xl border border-slate-700 text-center md:self-start transition">Lihat Selengkapnya</Link>
            </div>
          </div>
        </div>
      )}

      {/* Upcoming Event List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-16">
        <div className="flex justify-between items-end mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-black">Konser Mendatang</h2>
            <p className="text-slate-400 text-xs">Pastikan tiket aman sebelum kehabisan!</p>
          </div>
          <Link to="/events" className="text-cyan-400 text-sm font-bold hover:underline whitespace-nowrap">Lihat Semua →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {events.map(event => <EventCard key={event.id} event={event} />)}
        </div>
      </div>
    </div>
  );
};

export default Home;