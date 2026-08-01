import React, { useState, useEffect } from 'react';
import { socket } from '../services/socket';
import API from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unread, setUnread] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await API.get('/notifications');
        setNotifications(res.data.data);
      } catch (err) { console.error(err); }
    };
    fetchNotifications();

    socket.on('new_notification', (data) => {
      setNotifications((prev) => [data, ...prev]);
      setUnread(true);
    });

    return () => socket.off('new_notification');
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => { setIsOpen(!isOpen); setUnread(false); }}
        className="relative p-2 text-slate-400 hover:text-white transition"
      >
        🔔 {unread && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop for mobile */}
            <div
              className="fixed inset-0 z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute right-0 mt-3 w-72 sm:w-80 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl shadow-2xl p-4 overflow-hidden max-h-80 sm:max-h-96 overflow-y-auto z-50"
            >
              <h4 className="font-bold border-b border-slate-800 pb-2 mb-2 text-cyan-400">Pemberitahuan Terkini</h4>
              {notifications.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center">Belum ada update event terbaru.</p>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className="p-2 hover:bg-slate-800/50 rounded-lg text-xs mb-1 transition border-l-2 border-cyan-500 pl-2">
                    <p className="font-bold text-white">{n.title}</p>
                    <p className="text-slate-400">{n.message}</p>
                  </div>
                ))
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;