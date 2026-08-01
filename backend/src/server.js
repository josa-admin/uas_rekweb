// 1. Definisikan path absolut ke file .env
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Diarahkan keluar dari 'src' ke root folder 'backend' tempat file .env berada
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// 2. DEBUGGER: Mari kita intip apakah variabelnya masuk atau tidak

console.log("=== CHECKING ENVIRONMENT VARIABLES ===");
console.log("SUPABASE_URL Terbaca:", process.env.SUPABASE_URL ? "✅ YA" : "❌ TIDAK");
console.log("SUPABASE_KEY Terbaca:", process.env.SUPABASE_SERVICE_ROLE_KEY ? "✅ YA" : "❌ TIDAK");
console.log("======================================");

// 3. Baru import modul-modul aplikasi lainnya
import app from './app.js';
import http from 'http';
import { Server } from 'socket.io';
import { initNotificationSocket } from './sockets/notificationSocket.js';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] }
});

initNotificationSocket(io);

server.listen(PORT, () => {
  console.log(`Server running safely on http://localhost:${PORT}`);
});