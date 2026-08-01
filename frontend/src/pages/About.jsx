import React from 'react';

const About = () => (
  <div className="bg-slate-950 text-white min-h-screen py-16 px-6 text-center">
    <div className="max-w-2xl mx-auto">
      <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">Tentang KonserJogja</h1>
      <p className="text-slate-300 leading-relaxed text-sm md:text-base">
        KonserJogja adalah portal direktori pusat informasi panggung hiburan musik di seputaran wilayah Daerah Istimewa Yogyakarta. Kami berkomitmen menjembatani para promotor event keren dengan ribuan penikmat skena musik lokal maupun nasional di Jogja secara akurat dan real-time.
      </p>
      <div className="mt-8 p-4 border border-slate-800 bg-slate-900 rounded-xl text-xs text-slate-500">
        <p>© 2026 KonserJogja. All rights reserved.</p>
      </div>
    </div>
  </div>
);

export default About;