import { supabase } from '../config/supabase.js';
import { uploadToStorage } from '../services/storageService.js';
import { broadcastNotification } from '../sockets/notificationSocket.js';

export const getAllEvents = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('events')
      .select('*, categories(nama_kategori)')
      .order('tanggal_event', { ascending: true });

    if (error) throw error;
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getEventById = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('events')
      .select('*, categories(nama_kategori)')
      .eq('id', req.params.id)
      .single();

    if (error || !data) return res.status(404).json({ success: false, message: 'Event tidak ditemukan' });
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createEvent = async (req, res) => {
  try {
    let posterUrl = '';
    if (req.file) {
      posterUrl = await uploadToStorage(req.file, 'posters');
    }

    const eventData = {
      ...req.body,
      poster_url: posterUrl,
      lineup_artis: req.body.lineup_artis ? req.body.lineup_artis.split(',') : [],
      harga_tiket: parseFloat(req.body.harga_tiket || 0)
    };

    const { data, error } = await supabase.from('events').insert([eventData]).select().single();
    if (error) throw error;

    // Trigger Notification Real-Time
    const notifTitle = 'Konser Baru Dibuat!';
    const notifMessage = `${data.nama_event} resmi ditambahkan. Cek detail jadwalnya sekarang!`;
    
    const { data: notifData } = await supabase
      .from('notifications')
      .insert([{ title: notifTitle, message: notifMessage }])
      .select()
      .single();

    broadcastNotification(notifData);

    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateEvent = async (req, res) => {
  try {
    let updateData = { ...req.body };
    if (req.file) {
      updateData.poster_url = await uploadToStorage(req.file, 'posters');
    }
    if (req.body.lineup_artis) {
      updateData.lineup_artis = req.body.lineup_artis.split(',');
    }

    const { data, error } = await supabase
      .from('events')
      .update(updateData)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;

    // Trigger notification update
    const notif = { title: 'Pembaruan Event', message: `Informasi tiket/jadwal ${data.nama_event} telah diperbarui.` };
    const { data: nData } = await supabase.from('notifications').insert([notif]).select().single();
    broadcastNotification(nData);

    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const { error } = await supabase.from('events').delete().eq('id', req.params.id);
    if (error) throw error;
    return res.status(200).json({ success: true, message: 'Event berhasil dihapus' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};