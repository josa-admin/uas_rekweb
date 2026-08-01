import { supabase } from '../config/supabase.js';
import { uploadToStorage } from '../services/storageService.js';

export const getArticles = async (req, res) => {
  try {
    const { data, error } = await supabase.from('articles').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createArticle = async (req, res) => {
  try {
    let imgUrl = '';
    if (req.file) imgUrl = await uploadToStorage(req.file, 'articles');

    const articleData = { ...req.body, image_url: imgUrl };
    const { data, error } = await supabase.from('articles').insert([articleData]).select().single();
    if (error) throw error;
    return res.status(201).json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};