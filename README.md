# StreamingKuy

Platform streaming online ringan berbasis web menggunakan Firebase dan Ngrok.

## Fitur
- Import dan play video file external
- Share screen dengan WebRTC
- Open mic untuk audio
- Chat real-time via Firebase

## Setup

1. Install Firebase CLI:
   ```
   npm install -g firebase-tools
   ```

2. Login ke Firebase:
   ```
   firebase login
   ```

3. Buat proyek Firebase di https://console.firebase.google.com/

4. Update `firebase-config.js` dengan config proyek Anda.

5. Deploy ke Firebase:
   ```
   firebase init hosting
   firebase deploy
   ```

6. Untuk development dengan Ngrok:
   - Jalankan local server (misal dengan Python: `python -m http.server 8000`)
   - Install Ngrok: https://ngrok.com/
   - Jalankan: `ngrok http 8000`
   - Akses URL Ngrok untuk testing.

## Penggunaan
- Buka website.
- Klik "Share Screen" atau "Open Mic" untuk streaming.
- Upload video dan klik "Play Video".
- Ketik pesan di chat dan kirim.