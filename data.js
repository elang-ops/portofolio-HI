// SEMUA ISI WEB ADA DI FILE INI. Ubah, simpan, lalu refresh.
// Teks dalam [kurung siku] adalah bagian yang perlu kamu isi.
// Bagian yang daftarnya dikosongkan ([]) otomatis disembunyikan.

const DATA = {
  nama: "Haytsam Suchandra Wiranegara",
  namaSingkat: "Haytsam",
  peran: "Mahasiswa Sains Informasi Geografi",
  slogan: ["Membaca Ruang lewat Data,", "Membangun Solusi Berdampak."],

  tentang:
    "Saya mahasiswa S1 Sains Informasi Geografi di Universitas Negeri Surabaya. " +
    "Saya tertarik pada pemanfaatan data geospasial dan teknologi web untuk membantu menjawab persoalan nyata.",
  foto: "", // contoh: "foto.jpg" (taruh file di folder yang sama)

  // Isi username GitHub agar repo publikmu tampil otomatis. Kosongkan jika tidak perlu.
  githubUsername: "",

  kontak: {
    email: "[email@contoh.com]",
    telepon: "",      // hati-hati: web GitHub Pages bisa dilihat siapa saja
    linkedin: "",     // URL lengkap, contoh: https://linkedin.com/in/namakamu
    github: "",       // URL lengkap
    instagram: "",    // URL lengkap
    lokasi: "Surabaya, Indonesia",
  },

  pendidikan: [
    { periode: "[Tahun masuk] – Sekarang", tempat: "Universitas Negeri Surabaya", detail: "S1 Sains Informasi Geografi" },
    { periode: "[Tahun] – [Tahun]", tempat: "[Nama Sekolah]", detail: "SMA/SMK" },
  ],

  hardSkills: ["WebGIS", "Google Apps Script", "[Hard skill]", "[Hard skill]"],
  softSkills: ["[Soft skill]", "[Soft skill]", "[Soft skill]"],

  bahasa: [
    { nama: "Indonesia", level: "Native", persen: 100 },
    { nama: "Inggris", level: "[Level]", persen: 50 },
  ],

  organisasi: [
    { tahun: "[Tahun]", jabatan: "[Jabatan]", lembaga: "[Organisasi / Kepanitiaan]", deskripsi: "[Apa yang kamu kerjakan]" },
  ],

  // kategori dipakai untuk tombol filter
  proyek: [
    {
      judul: "SIGAP",
      tahun: "2026",
      kategori: "GIS",
      deskripsi: "System for Integrated Geospatial Analysis and Prediction of Landfill Fires: WebGIS terintegrasi untuk antisipasi dan pemantauan kebakaran TPA (PKM-KC).",
      link: "",
    },
    {
      judul: "Pantau Views",
      tahun: "2026",
      kategori: "Web",
      deskripsi: "Dashboard pemantau views video YouTube, Instagram, dan TikTok (input manual) dengan Google Sheets dan Apps Script.",
      link: "",
    },
  ],

  prestasi: [
    { judul: "Juara 2 PKM-KC, Liga PKM X PIMNESA (2026)", detail: "Karya SIGAP, bersama tim" },
  ],

  seminar: ["[Nama seminar / konferensi (tahun)]"],
  sertifikat: ["[Nama sertifikat]"],
  relawan: ["[Kegiatan relawan (tahun)]"],
  minatKarier: ["[Bidang karier]", "[Bidang karier]"],
};
