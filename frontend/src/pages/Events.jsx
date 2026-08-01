import React, { useState, useEffect } from 'react';
import API from '../services/api';
import EventCard from '../components/EventCard';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [categories, setCategories] = useState([]);

  // Filter States
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        const resEvent = await API.get('/events');
        setEvents(resEvent.data.data);
        setFilteredEvents(resEvent.data.data);

        const resCat = await API.get('/categories');
        setCategories(resCat.data.data);
      } catch (err) { console.error(err); }
    };
    loadData();
  }, []);

  // Real-time filtering effect without any reload
  useEffect(() => {
    let output = events;

    if (search) {
      output = output.filter(e => e.nama_event.toLowerCase().includes(search.toLowerCase()) || e.venue.toLowerCase().includes(search.toLowerCase()));
    }
    if (selectedType) {
      output = output.filter(e => e.jenis_event === selectedType);
    }
    if (selectedCat) {
      output = output.filter(e => e.kategori_id?.toString() === selectedCat.toString());
    }
    if (selectedDate) {
      output = output.filter(e => e.tanggal_event.split('T')[0] === selectedDate);
    }

    setFilteredEvents(output);
  }, [search, selectedType, selectedCat, selectedDate, events]);

  return (
    <div className="bg-slate-950 text-white min-h-screen p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-black mb-2">Eksplorasi Agenda Konser</h1>
        <p className="text-slate-400 text-xs mb-6 sm:mb-8">Gunakan filter cerdas di bawah untuk mencari panggung idaman secara instan.</p>

        {/* Filter Panel Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-slate-900 border border-slate-800 p-4 sm:p-5 rounded-2xl mb-6 sm:mb-8">
          <input
            type="text"
            placeholder="Cari nama event atau venue..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-sm text-slate-200 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition"
          />
          
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-sm text-slate-200 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition"
          >
            <option value="">Semua Jenis Event</option>
            <option value="Konser Musik">Konser Musik</option>
            <option value="Festival Musik">Festival Musik</option>
            <option value="Showcase / Gigs">Showcase / Gigs</option>
          </select>

          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-sm text-slate-200 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition"
          >
            <option value="">Semua Kategori Musik</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.nama_kategori}</option>)}
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-sm text-slate-200 p-3 rounded-xl focus:outline-none focus:border-cyan-500 transition"
          />
        </div>

        {/* Real-time Result List */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 sm:py-20 text-slate-500 border border-dashed border-slate-800 rounded-3xl">
            <p className="text-lg font-bold mb-1">Wah, Jadwal Konser Kosong!</p>
            <p className="text-xs">Coba ubah kombinasi filter atau keyword pencarianmu.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredEvents.map(event => <EventCard key={event.id} event={event} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;