import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EventCard = ({ event }) => {
  const getBadgeColor = (type) => {
    if (type === 'Festival Musik') return 'bg-purple-500/10 text-purple-400 border border-purple-500/20';
    if (type === 'Showcase / Gigs') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
    return 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20';
  };

  return (
    <motion.div whileHover={{ y: -8 }} className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden shadow-lg flex flex-col group h-full">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-800">
        <img src={event.poster_url || 'https://via.placeholder.com/400x300?text=No+Poster'} alt={event.nama_event} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
        <span className={`absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full ${getBadgeColor(event.jenis_event)}`}>
          {event.jenis_event}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <span className="text-xs text-cyan-400 font-semibold tracking-wider block mb-1">{event.categories?.nama_kategori || 'Umum'}</span>
          <h3 className="text-lg font-bold text-white leading-tight mb-2 group-hover:text-cyan-300 transition line-clamp-1">{event.nama_event}</h3>
          <p className="text-slate-400 text-xs flex items-center gap-1.5 mb-1">📍 {event.venue}</p>
          <p className="text-slate-400 text-xs flex items-center gap-1.5 mb-3">📅 {new Date(event.tanggal_event).toLocaleDateString('id-ID', { dateStyle: 'long' })}</p>
        </div>
        <div className="pt-4 border-t border-slate-800 flex justify-between items-center mt-auto">
          <div>
            <span className="text-[10px] text-slate-500 uppercase font-bold block">Mulai Dari</span>
            <span className="text-sm font-black text-emerald-400">{event.harga_tiket === 0 ? "Gratis" : `Rp ${event.harga_tiket.toLocaleString()}`}</span>
          </div>
          <Link to={`/events/${event.id}`} className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg transition">Detail</Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;