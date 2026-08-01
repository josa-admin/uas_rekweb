import { supabase } from '../config/supabase.js';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt.js';

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data: admin, error } = await supabase
      .from('admins')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !admin) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }

    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }

    const token = generateToken({ id: admin.id, name: admin.name, email: admin.email });
    return res.status(200).json({ success: true, token, admin: { name: admin.name, email: admin.email } });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProfile = async (req, res) => {
  return res.status(200).json({ success: true, admin: req.admin });
};