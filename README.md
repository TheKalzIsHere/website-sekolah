# Website SMAN 2 Konawe Selatan
Buka folder di VS Code, klik kanan index.html, pilih Open with Live Server.

Data sekolah: edit js/config.js. Foto: simpan di assets/images/.

## Mengaktifkan admin dan formulir
1. Buat proyek di console.firebase.google.com, tambahkan Web App, salin config ke js/config.js.
2. Aktifkan Authentication (Email/Password) dan buat user admin.
3. Buat Firestore, tempel isi firestore.rules ke tab Rules, Publish.
4. Buat dokumen admins/{UID user admin} (isi bebas).
