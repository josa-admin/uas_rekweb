import multer from 'multer';

// Menggunakan Memory Storage untuk diteruskan langsung ke Supabase Storage
const storage = multer.memoryStorage();

export const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit 5MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Hanya diperbolehkan mengunggah file gambar!'), false);
    }
  }
});