const DATA_SEKOLAH = {
  // GANTI DI SINI: Password pembuka admin. Ini hanya penghalang sederhana di browser, bukan keamanan server.
  "passwordAdmin": "kbfamily123",

  // GANTI DI SINI: Nama, slogan, deskripsi, foto beranda, dan dua kartu kecil di atas foto.
  "namaSekolah": "KB Family",
  "slogan": "Belajar Sambil Bermain, Tumbuh dengan Bahagia",
  "deskripsiHero": "Tempat anak mengenal hal baru melalui kegiatan bermain, bergerak, bercerita, dan berinteraksi bersama teman.",
  "fotoHero": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1100&q=85",
  "fotoTentang": "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=900&q=85",
  "judulTentang": "Masa kecil adalah waktu untuk mencoba banyak hal.",
  "captionTentang": "Belajar melalui pengalaman sehari-hari",
  "kartuHero": [
    { "ikon": "⌂", "judul": "Lingkungan", "keterangan": "Aman & Nyaman" },
    { "ikon": "♡", "judul": "Kelompok usia", "keterangan": "2–4 Tahun" }
  ],

  // GANTI DI SINI: Nomor WhatsApp sekolah, format angka internasional tanpa tanda +.
  "nomorWhatsApp": "62812xxxxxxx",
  // GANTI DI SINI: Email, alamat, jam buka, tautan Google Maps, dan NPSN sekolah.
  "email": "",
  "alamat": "",
  "jamOperasional": "",
  "linkGoogleMaps": "",
  "npsn": "",

  // GANTI DI SINI: Visi dan misi resmi sekolah. Rumusan awal di bawah ini hanya contoh.
  "visi": "Mendampingi anak agar tumbuh bahagia, percaya diri, mandiri, dan siap belajar melalui pengalaman bermain yang bermakna.",
  "catatanVisi": "Rumusan visi dan misi berikut merupakan contoh; sesuaikan dengan dokumen resmi KB Family sebelum dipublikasikan.",
  "misi": [
    "Menghadirkan kegiatan yang mendorong rasa ingin tahu dan kreativitas.",
    "Membiasakan anak berkomunikasi, berbagi, dan menghargai teman.",
    "Melatih kemandirian melalui rutinitas sesuai tahap usia.",
    "Menjalin komunikasi yang baik dengan keluarga anak."
  ],
  "tentangKami": "KB Family merupakan kelompok bermain untuk anak usia dini. Kegiatan dapat mencakup bermain bersama, mengenal bahasa dan lingkungan, melatih gerak, serta membiasakan kemandirian sederhana.\n\nSetiap anak berkembang dengan kecepatan yang berbeda. Pengalaman belajar dapat disesuaikan dengan tahap tumbuh kembang dan kebutuhan masing-masing anak.",

  // GANTI DI SINI: Keunggulan yang ingin dijelaskan kepada orang tua.
  "keunggulan": [
    { "ikon": "✳", "judul": "Belajar Aktif", "deskripsi": "Anak mencoba, bergerak, bertanya, dan menemukan hal baru lewat kegiatan bermain." },
    { "ikon": "♡", "judul": "Pendamping Penuh Kasih", "deskripsi": "Guru mendampingi anak dengan sabar dan memberi ruang untuk belajar mandiri." },
    { "ikon": "⌂", "judul": "Lingkungan Aman", "deskripsi": "Ruang dan kegiatan belajar dirancang agar anak merasa nyaman saat bereksplorasi." },
    { "ikon": "✿", "judul": "Tumbuh Optimal", "deskripsi": "Perkembangan bahasa, gerak, sosial, dan kemandirian diperhatikan sesuai tahap anak." }
  ],

  // GANTI DI SINI: Kelompok program, foto, dan fokus belajar. Tulis satu fokus pada setiap baris di admin.
  "programPembelajaran": [
    {
      "usia": "2–3 tahun",
      "judul": "Mulai mengenal dunia",
      "foto": "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=300&q=80",
      "fokus": [
        "Motorik: Meremas, menyusun, dan berjalan seimbang.",
        "Bahasa: Mengenal nama benda dan menyampaikan keinginan.",
        "Kemandirian: Merapikan mainan dan mencoba makan sendiri.",
        "Karakter: Mengenal giliran dan berbagi dengan teman."
      ]
    },
    {
      "usia": "3–4 tahun",
      "judul": "Belajar mencoba",
      "foto": "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=300&q=80",
      "fokus": [
        "Motorik: Menggunting aman, menggambar, dan bermain gerak.",
        "Bahasa: Bercerita singkat dan mengikuti arahan sederhana.",
        "Kemandirian: Memakai alas kaki dan menjaga barang pribadi.",
        "Karakter: Mengenali perasaan dan belajar bekerja bersama."
      ]
    },
    {
      "usia": "4–5 tahun",
      "judul": "Siap melangkah lebih jauh",
      "foto": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=300&q=80",
      "fokus": [
        "Motorik: Menggambar bentuk dan koordinasi gerak berurutan.",
        "Bahasa: Menyimak cerita dan mengungkapkan pendapat.",
        "Kemandirian: Menyelesaikan rutinitas dengan bantuan seperlunya.",
        "Karakter: Bertanggung jawab dan menghargai perbedaan."
      ]
    }
  ],

  // GANTI DI SINI: Urutan dan waktu kegiatan sehari-hari. Kosongkan jam jika belum ditetapkan.
  "jadwalHarian": [
    { "jam": "", "kegiatan": "Datang & Sambutan", "deskripsi": "Menyapa guru dan bersiap memulai hari." },
    { "jam": "", "kegiatan": "Bermain Bebas", "deskripsi": "Memilih permainan dan mengenal teman." },
    { "jam": "", "kegiatan": "Belajar Terarah", "deskripsi": "Mencoba kegiatan bersama guru." },
    { "jam": "", "kegiatan": "Makan Bersama", "deskripsi": "Beristirahat dan berlatih mandiri." },
    { "jam": "", "kegiatan": "Pulang", "deskripsi": "Berpamitan dan kembali bersama keluarga." }
  ],

  // GANTI DI SINI: Galeri aktivitas. Foto saat ini adalah ilustrasi; ganti dengan foto berizin.
  "catatanAktivitas": "Foto ilustrasi dari Unsplash. Ganti dengan dokumentasi KB Family setelah memperoleh izin.",
  "aktivitas": [
    { "foto": "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80", "judul": "Belajar bersama", "kategori": "Kelas", "tanggal": "" },
    { "foto": "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80", "judul": "Jelajah sekitar", "kategori": "Outdoor", "tanggal": "" },
    { "foto": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80", "judul": "Waktu bersama", "kategori": "Acara", "tanggal": "" },
    { "foto": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80", "judul": "Belajar sambil mencoba", "kategori": "Kelas", "tanggal": "" },
    { "foto": "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=800&q=80", "judul": "Bermain di alam", "kategori": "Outdoor", "tanggal": "" }
  ],

  // GANTI DI SINI: Nama, jabatan, motto, dan foto guru. Profil di bawah adalah data contoh.
  "catatanGuru": "Profil berikut adalah data ilustrasi, bukan data staf KB Family. Ganti sebelum dipublikasikan.",
  "guru": [
    { "foto": "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80", "nama": "Bu Rina", "jabatan": "Contoh · Guru Kelompok", "motto": "Setiap anak punya waktunya sendiri untuk berkembang." },
    { "foto": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80", "nama": "Bu Maya", "jabatan": "Contoh · Guru Pendamping", "motto": "Bermain memberi banyak kesempatan untuk belajar." },
    { "foto": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80", "nama": "Pak Arif", "jabatan": "Contoh · Tenaga Pendidik", "motto": "Mendengarkan anak adalah bagian dari mendampingi." }
  ],

  // GANTI DI SINI: Testimoni orang tua. Isi contoh; ganti dengan kutipan dan izin yang sudah dikonfirmasi.
  "catatanTestimoni": "Testimoni ini contoh teks, bukan kutipan orang tua sebenarnya. Ganti dengan testimoni yang telah disetujui.",
  "testimoni": [
    { "namaOrangTua": "Contoh · Ibu Nisa", "isi": "Anak saya mulai berani bercerita tentang kegiatan dan teman-temannya sepulang sekolah.", "foto": "" },
    { "namaOrangTua": "Contoh · Bapak Dimas", "isi": "Saya senang melihat anak mencoba melakukan beberapa hal sendiri dalam rutinitas sehari-hari.", "foto": "" },
    { "namaOrangTua": "Contoh · Ibu Ayu", "isi": "Kegiatan bermain membuat anak punya pengalaman baru untuk diceritakan di rumah.", "foto": "" }
  ],

  // GANTI DI SINI: Pertanyaan dan jawaban yang sering ditanyakan orang tua.
  "faq": [
    { "pertanyaan": "Usia berapa anak dapat mendaftar?", "jawaban": "Kelompok usia yang dicontohkan di situs ini adalah 2–5 tahun. Batas usia dan kelas yang tersedia perlu dikonfirmasi kepada KB Family." },
    { "pertanyaan": "Jam sekolah KB Family pukul berapa?", "jawaban": "Jam operasional belum tersedia. Silakan hubungi sekolah setelah nomor kontak resmi dilengkapi." },
    { "pertanyaan": "Apakah orang tua boleh menunggu?", "jawaban": "Kebijakan pendampingan berbeda di setiap sekolah dan kelompok usia. Tanyakan ketentuan ini kepada pihak KB Family." },
    { "pertanyaan": "Bagaimana cara mendaftar?", "jawaban": "Isi formulir di bagian pendaftaran. Rincian yang dimasukkan akan disiapkan sebagai pesan WhatsApp untuk dikirim ke nomor sekolah." }
  ],

  // GANTI DI SINI: Daftar pilihan kelompok usia pada formulir pendaftaran.
  "pilihanKelas": ["Kelompok usia 2–3 tahun", "Kelompok usia 3–4 tahun", "Kelompok usia 4–5 tahun"],

  // GANTI DI SINI: Teks galeri video. Tambahkan berkas video lokal saat dokumentasi tersedia.
  "videoPembelajaran": [
    { "judul": "Video pembelajaran", "deskripsi": "Aset video belum tersedia. Tambahkan berkas video lokal saat dokumentasi sudah siap." }
  ],

  // GANTI DI SINI: Warna tema. Gunakan format HEX, contoh #5FA86B.
  "warnaTema": {
    "utama": "#5FA86B",
    "aksen": "#FFC94D",
    "latar": "#FFF8EC"
  }
};
