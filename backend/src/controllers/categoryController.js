import { supabase } from '../config/supabase.js';

export const getCategories = async (req, res) => {
  try {
    const { data, error } = await supabase.from('categories').select('*').order('nama_kategori');
    if (error) throw error;
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { data, error } = await supabase.from('categories').insert([req.body]).select().single();
    if (error) throw error;
    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};