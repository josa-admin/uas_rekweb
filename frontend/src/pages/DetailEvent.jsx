import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

const DetailEvent = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await API.get(`/events/${id}`);
        setEvent(res.data.data);
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="text-center text-white py-20">Memuat rincian event super seru...</div>;
  if (!event) return <div className="text-center text-white py-20">Yah, Event tidak ditemukan atau telah dihapus.</div>;

  return (
    <div className="bg-slate-950 text-white min-h-screen py-8 sm:py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        {/* Layout: stacked on mobile, side-by-side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {/* Poster Section */}
          <div className="md:col-span-1 bg-slate-950 p-5 sm:p-6 flex flex-col justify-center items-center md:border-r border-b md:border-b-0 border-slate-800">
            <img
              src={event.poster_url || 'https://via.placeholder.com/400x600'}
              alt={event.nama_event}
              className="w-full max-w-xs md:max-w-full h-auto rounded-2xl shadow-xl object-cover"
            />
            <span className="mt-4 px-4 py-1.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">{event.status}</span>
          </div>

          {/* Info Section */}
          <div className="md:col-span-2 p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-cyan-400 font-bold text-xs uppercase tracking-widest">{event.jenis_event}</span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black mt-2 mb-4 text-white leading-tight">{event.nama_event}</h1>
              
              <p className="text-slate-300 text-sm leading-relaxed mb-6 whitespace-pre-line">{event.deskripsi}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-slate-800/80 py-4 mb-6 text-sm text-slate-300">
                <p>📍 <strong>Tempat / Venue:</strong> <br/><span className="text-slate-400 text-xs">{event.venue} ({event.alamat || 'Yogyakarta'})</span></p>
                <p>📅 <strong>Waktu &amp; Tanggal:</strong> <br/><span className="text-slate-400 text-xs">{new Date(event.tanggal_event).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })} WIB</span></p>
              </div>

              {event.lineup_artis && event.lineup_artis.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Lineup Artis &amp; Musisi:</h4>
                  <div className="flex flex-wrap gap-2">
                    {event.lineup_artis.map((a, idx) => (
                      <span key={idx} className="bg-slate-950 border border-slate-800 text-xs font-medium px-3 py-1 rounded-md text-slate-200">{a}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-950 p-4 rounded-2xl border border-slate-800 mt-4 gap-4">
              <div>
                <span className="text-xs text-slate-500 font-bold block uppercase">Harga Tiket Resmi</span>
                <span className="text-xl font-black text-emerald-400">{event.harga_tiket === 0 ? "Gratis / Free Entry" : `Rp ${event.harga_tiket.toLocaleString()}`}</span>
              </div>
              {event.link_tiket ? (
                <a href={event.link_tiket} target="_blank" rel="noreferrer" className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black px-6 py-3 rounded-xl text-center transition shadow-lg shadow-cyan-500/10">Beli Tiket Resmi Here 🎟️</a>
              ) : (
                <span className="text-xs text-slate-400 italic">Hubungi Penyelenggara di Venue</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailEvent;