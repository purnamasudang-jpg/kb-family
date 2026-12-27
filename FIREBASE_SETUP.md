# Panduan Firebase KB Family

Website memakai Firebase Authentication untuk login admin dan Firestore untuk konten. Foto tetap berupa URL; Firebase Storage tidak dipakai. Dokumen publik berada di `site/content`.

1. Buat project di [Firebase Console](https://console.firebase.google.com/).
2. Di **Project settings → General**, tambahkan aplikasi Web. Salin `apiKey`, `authDomain`, `projectId`, dan `appId` ke field yang sama di `firebase-config.js`. Konfigurasi web ini bukan kata sandi; jangan pernah menaruh service-account key di situs.
3. Di **Authentication → Sign-in method**, aktifkan **Email/Password**. Lalu di **Users**, pilih **Add user** untuk membuat akun admin. Situs tidak menyediakan pendaftaran akun.
4. Buka **Firestore Database → Create database**. Pilih lokasi yang paling dekat dengan pengguna; lokasi database tidak dapat diganti setelah dibuat.
5. Di **Authentication → Users**, buka akun admin dan salin **UID**-nya.
6. Di **Firestore Database → Rules**, ganti `GANTI_UID_ADMIN` di `firestore.rules` dengan UID tersebut, lalu **Publish**. Aturan mengizinkan pembacaan konten publik, tetapi hanya UID yang didaftarkan yang boleh membuat atau mengubah `site/content`; dokumen lain tidak dapat diakses.
7. Setelah konfigurasi disimpan, uji situs melalui HTTPS atau server lokal di `localhost`. Login dengan email dan kata sandi admin, ubah satu teks, lalu pastikan perubahan terlihat di halaman publik. Jangan memasukkan service-account key atau membuat aturan Firestore terbuka untuk penulisan.

`firebase-config.js` dan perubahan Rules harus ikut diterapkan sebelum fitur admin aktif. Saat Firebase belum dikonfigurasi, halaman publik tetap memakai isi bawaan `data.js` dan panel admin menampilkan pemberitahuan konfigurasi.
