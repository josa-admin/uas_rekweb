import React, { useState, useEffect } from 'react';
import API from '../services/api';

// ────────────────────────────────────────────────
// Modal Edit Konser
// ────────────────────────────────────────────────
const EditModal = ({ event, categories, onClose, onSaved }) => {
  const [namaEvent, setNamaEvent]   = useState(event.nama_event || '');
  const [jenisEvent, setJenisEvent] = useState(event.jenis_event || 'Konser Musik');
  const [venue, setVenue]           = useState(event.venue || '');
  const [alamat, setAlamat]         = useState(event.alamat || '');
  const [tanggal, setTanggal]       = useState(
    event.tanggal_event ? event.tanggal_event.slice(0, 16) : ''
  );
  const [harga, setHarga]           = useState(event.harga_tiket || 0);
  const [deskripsi, setDeskripsi]   = useState(event.deskripsi || '');
  const [lineup, setLineup]         = useState(
    Array.isArray(event.lineup_artis) ? event.lineup_artis.join(', ') : (event.lineup_artis || '')
  );
  const [linkTiket, setLinkTiket]   = useState(event.link_tiket || '');
  const [katId, setKatId]           = useState(event.kategori_id || (categories[0]?.id || ''));
  const [posterFile, setPosterFile] = useState(null);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('nama_event',    namaEvent);
    formData.append('jenis_event',   jenisEvent);
    formData.append('venue',         venue);
    formData.append('alamat',        alamat);
    formData.append('tanggal_event', tanggal);
    formData.append('harga_tiket',   harga);
    formData.append('deskripsi',     deskripsi);
    formData.append('lineup_artis',  lineup);
    formData.append('link_tiket',    linkTiket);
    formData.append('kategori_id',   katId);
    if (posterFile) formData.append('poster', posterFile);

    try {
      await API.put(`/events/${event.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memperbarui event');
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Modal Box */}
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto shadow-2xl shadow-black/50">
        {/* Header */}
        <div className="flex justify-between items-center p-4 sm:p-6 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <div>
            <h2 className="text-base sm:text-lg font-black text-cyan-400">Edit Data Konser</h2>
            <p className="text-xs text-slate-500 mt-0.5 truncate max-w-[200px] sm:max-w-xs">{event.nama_event}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white hover:bg-slate-800 w-8 h-8 rounded-full flex items-center justify-center transition text-lg font-bold flex-shrink-0"
          >✕</button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 text-xs">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-center">
              {error}
            </div>
          )}

          {/* Nama & Jenis */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1.5 font-bold text-slate-400">Nama Konser / Event</label>
              <input
                type="text" required value={namaEvent}
                onChange={e => setNamaEvent(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition"
              />
            </div>
            <div>
              <label className="block mb-1.5 font-bold text-slate-400">Jenis Event</label>
              <select value={jenisEvent} onChange={e => setJenisEvent(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition">
                <option value="Konser Musik">Konser Musik</option>
                <option value="Festival Musik">Festival Musik</option>
                <option value="Showcase / Gigs">Showcase / Gigs</option>
              </select>
            </div>
          </div>

          {/* Kategori */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">Kategori Musik</label>
            <select value={katId} onChange={e => setKatId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition">
              {categories.map(c => <option key={c.id} value={c.id}>{c.nama_kategori}</option>)}
            </select>
          </div>

          {/* Venue & Harga */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1.5 font-bold text-slate-400">Venue</label>
              <input type="text" required value={venue} onChange={e => setVenue(e.target.value)}
                placeholder="Stadion Kridosono"
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition" />
            </div>
            <div>
              <label className="block mb-1.5 font-bold text-slate-400">Harga Tiket (Rp)</label>
              <input type="number" required value={harga} onChange={e => setHarga(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition" />
            </div>
          </div>

          {/* Alamat */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">Alamat Lengkap</label>
            <input type="text" value={alamat} onChange={e => setAlamat(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition" />
          </div>

          {/* Tanggal */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">Tanggal &amp; Waktu</label>
            <input type="datetime-local" required value={tanggal} onChange={e => setTanggal(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition" />
          </div>

          {/* Lineup */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">Lineup Artis (pisahkan koma)</label>
            <input type="text" value={lineup} onChange={e => setLineup(e.target.value)}
              placeholder="Sheila on 7, Ndarboy Genk"
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition" />
          </div>

          {/* Link Tiket */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">Link Pembelian Tiket</label>
            <input type="url" value={linkTiket} onChange={e => setLinkTiket(e.target.value)}
              placeholder="https://loket.com/..."
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition" />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">Deskripsi Event</label>
            <textarea rows="3" value={deskripsi} onChange={e => setDeskripsi(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 focus:border-cyan-500 p-2.5 rounded-lg text-white outline-none transition resize-none" />
          </div>

          {/* Poster */}
          <div>
            <label className="block mb-1.5 font-bold text-slate-400">
              Ganti Poster Image{' '}
              <span className="text-slate-600 font-normal">(kosongkan jika tidak diganti)</span>
            </label>
            {event.poster_url && (
              <img src={event.poster_url} alt="poster saat ini"
                className="w-20 h-20 object-cover rounded-lg mb-2 border border-slate-700" />
            )}
            <input type="file" accept="image/*" onChange={e => setPosterFile(e.target.files[0])}
              className="w-full text-slate-400" />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold p-3 rounded-xl transition">
              Batal
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-800 disabled:cursor-not-allowed text-slate-950 font-black p-3 rounded-xl transition">
              {loading ? 'Menyimpan...' : 'Simpan Perubahan ✓'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ────────────────────────────────────────────────
// Main Dashboard
// ────────────────────────────────────────────────
const AdminDashboard = () => {
  const [events, setEvents]       = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null); // event yang sedang diedit
  const [activeTab, setActiveTab] = useState('tambah'); // mobile tab state

  // Form State (tambah baru)
  const [namaEvent, setNamaEvent]   = useState('');
  const [jenisEvent, setJenisEvent] = useState('Konser Musik');
  const [venue, setVenue]           = useState('');
  const [alamat, setAlamat]         = useState('');
  const [tanggal, setTanggal]       = useState('');
  const [harga, setHarga]           = useState(0);
  const [deskripsi, setDeskripsi]   = useState('');
  const [lineup, setLineup]         = useState('');
  const [linkTiket, setLinkTiket]   = useState('');
  const [katId, setKatId]           = useState('');
  const [posterFile, setPosterFile] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const resE = await API.get('/events');
      setEvents(resE.data.data);
      const resC = await API.get('/categories');
      setCategories(resC.data.data);
      if (resC.data.data.length > 0) setKatId(resC.data.data[0].id);
    } catch (err) { console.error(err); }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('nama_event',    namaEvent);
    formData.append('jenis_event',   jenisEvent);
    formData.append('venue',         venue);
    formData.append('alamat',        alamat);
    formData.append('tanggal_event', tanggal);
    formData.append('harga_tiket',   harga);
    formData.append('deskripsi',     deskripsi);
    formData.append('lineup_artis',  lineup);
    formData.append('link_tiket',    linkTiket);
    formData.append('kategori_id',   katId);
    if (posterFile) formData.append('poster', posterFile);

    try {
      await API.post('/events', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      alert('Event berhasil ditambahkan & notifikasi terkirim real-time!');
      setNamaEvent(''); setVenue(''); setAlamat(''); setTanggal('');
      setHarga(0); setDeskripsi(''); setLineup(''); setLinkTiket(''); setPosterFile(null);
      loadDashboardData();
      setActiveTab('kelola'); // switch to manage tab after adding
    } catch (err) { alert(err.response?.data?.message || 'Gagal tambah data'); }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus event legendaris ini?')) {
      try {
        await API.delete(`/events/${id}`);
        loadDashboardData();
      } catch (err) { console.error(err); }
    }
  };

  const handleEditSaved = () => {
    setEditingEvent(null);
    loadDashboardData();
    alert('Data konser berhasil diperbarui! Notifikasi terkirim ke pengunjung.');
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      {/* Modal Edit — tampil jika editingEvent !== null */}
      {editingEvent && (
        <EditModal
          event={editingEvent}
          categories={categories}
          onClose={() => setEditingEvent(null)}
          onSaved={handleEditSaved}
        />
      )}

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden sticky top-[65px] z-40 bg-slate-950 border-b border-slate-800 px-4 py-2 flex gap-2">
        <button
          onClick={() => setActiveTab('tambah')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
            activeTab === 'tambah'
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          ➕ Tambah Event
        </button>
        <button
          onClick={() => setActiveTab('kelola')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition ${
            activeTab === 'kelola'
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          📋 Kelola ({events.length})
        </button>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 max-w-screen-2xl mx-auto">
        {/* Form Tambah Data */}
        <div className={`lg:col-span-1 bg-slate-900 border border-slate-800 p-5 sm:p-6 rounded-2xl h-fit ${activeTab === 'kelola' ? 'hidden lg:block' : 'block'}`}>
          <h2 className="text-xl font-black mb-4 text-cyan-400">Tambah Konser Baru</h2>
          <form onSubmit={handleCreateEvent} className="space-y-4 text-xs">
            <div>
              <label className="block mb-1 font-bold text-slate-400">Nama Konser/Event</label>
              <input type="text" required value={namaEvent} onChange={e => setNamaEvent(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition" />
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Jenis Event</label>
              <select value={jenisEvent} onChange={e => setJenisEvent(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition">
                <option value="Konser Musik">Konser Musik</option>
                <option value="Festival Musik">Festival Musik</option>
                <option value="Showcase / Gigs">Showcase / Gigs</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Kategori Musik</label>
              <select value={katId} onChange={e => setKatId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition">
                {categories.map(c => <option key={c.id} value={c.id}>{c.nama_kategori}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block mb-1 font-bold text-slate-400">Venue</label>
                <input type="text" required value={venue} onChange={e => setVenue(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition" placeholder="Stadion Kridosono" />
              </div>
              <div>
                <label className="block mb-1 font-bold text-slate-400">Harga Tiket (Angka)</label>
                <input type="number" required value={harga} onChange={e => setHarga(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition" />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Tanggal &amp; Waktu</label>
              <input type="datetime-local" required value={tanggal} onChange={e => setTanggal(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition" />
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Lineup Artis (Pisahkan dengan koma)</label>
              <input type="text" value={lineup} onChange={e => setLineup(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition" placeholder="Sheila on 7, Ndarboy Genk" />
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Link Pembelian Tiket</label>
              <input type="url" value={linkTiket} onChange={e => setLinkTiket(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition" placeholder="https://loket.com/..." />
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Deskripsi Event</label>
              <textarea rows="3" value={deskripsi} onChange={e => setDeskripsi(e.target.value)} className="w-full bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition resize-none"></textarea>
            </div>
            <div>
              <label className="block mb-1 font-bold text-slate-400">Upload Poster Image</label>
              <input type="file" onChange={e => setPosterFile(e.target.files[0])} className="w-full text-slate-400" />
            </div>
            <button type="submit" className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black p-3 rounded-xl transition mt-4">Publish Event &amp; Kirim Broadcast 📣</button>
          </form>
        </div>

        {/* Tabel Manajemen Event */}
        <div className={`lg:col-span-2 bg-slate-900 border border-slate-800 p-4 sm:p-6 rounded-2xl h-fit ${activeTab === 'tambah' ? 'hidden lg:block' : 'block'}`}>
          <div className="flex justify-between items-center mb-4 sm:mb-6 gap-4">
            <h2 className="text-lg sm:text-xl font-black text-white">Manajemen Database Konser</h2>
            <span className="bg-slate-950 border border-slate-800 px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-400 whitespace-nowrap">Total: {events.length} Terdaftar</span>
          </div>

          {/* Mobile Event Cards (visible on small screens) */}
          <div className="sm:hidden space-y-3">
            {events.map((e) => (
              <div key={e.id} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <p className="font-bold text-slate-200 text-sm leading-tight">{e.nama_event}</p>
                  <div className="flex gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => setEditingEvent(e)}
                      className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold px-2 py-1 rounded border border-amber-500/20 transition text-xs"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(e.id)}
                      className="bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold px-2 py-1 rounded border border-red-500/20 transition text-xs"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mb-1">{e.jenis_event}</p>
                <p className="text-xs text-slate-400">📍 {e.venue}</p>
                <p className="text-xs text-slate-400">📅 {new Date(e.tanggal_event).toLocaleDateString('id-ID')}</p>
              </div>
            ))}
          </div>

          {/* Desktop Table (hidden on small screens) */}
          <div className="hidden sm:block overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider bg-slate-950/50">
                  <th className="p-3">Nama Konser</th>
                  <th className="p-3">Jenis</th>
                  <th className="p-3">Venue</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {events.map((e) => (
                  <tr key={e.id} className="border-b border-slate-800/60 hover:bg-slate-800/20 transition">
                    <td className="p-3 font-bold text-slate-200">{e.nama_event}</td>
                    <td className="p-3 text-slate-400">{e.jenis_event}</td>
                    <td className="p-3 text-slate-400">{e.venue}</td>
                    <td className="p-3 text-slate-400">{new Date(e.tanggal_event).toLocaleDateString('id-ID')}</td>
                    <td className="p-3 text-center">
                      <div className="flex gap-2 justify-center">
                        {/* Tombol Edit */}
                        <button
                          onClick={() => setEditingEvent(e)}
                          className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold px-2.5 py-1 rounded border border-amber-500/20 transition"
                        >
                          Edit
                        </button>
                        {/* Tombol Hapus */}
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold px-2.5 py-1 rounded border border-red-500/20 transition"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
export { AdminDashboard };