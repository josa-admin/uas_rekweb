import React, { useState, useEffect } from 'react';
import API from '../services/api';

const Articles = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const res = await API.get('/articles');
        setArticles(res.data.data);
      } catch (err) { console.error(err); }
    };
    loadArticles();
  }, []);

  return (
    <div className="bg-slate-950 text-white min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black mb-1">Berita Skena Musik Jogja</h1>
        <p className="text-slate-400 text-xs mb-8">Informasi tips n trik nonton konser, ulasan gigs lokal, dan kabar rilisan musisi Jogja terhangat.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map(art => (
            <div key={art.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg p-5">
              {art.image_url && <img src={art.image_url} alt={art.title} className="w-full h-44 object-cover rounded-xl mb-4" />}
              <h3 className="text-lg font-bold mb-2 text-white">{art.title}</h3>
              <p className="text-slate-400 text-xs line-clamp-4 leading-relaxed mb-4">{art.content}</p>
              <span className="text-[10px] text-slate-500 block font-medium">{new Date(art.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Articles;