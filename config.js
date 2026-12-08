// ================== PENGATURAN WEBSITE ARKUN ==================
// File ini satu-satunya yang perlu diubah tim. Simpan, lalu commit di GitHub.

window.ARKUN_CONFIG = {
  // 1) Google Form untuk laporan.
  //    Buka form > titik tiga (⋮) > "Dapatkan link isian otomatis", isi asal semua kolom,
  //    klik "Dapatkan link", lalu salin. Link-nya berbentuk:
  //    https://docs.google.com/forms/d/e/XXXXXXXX/viewform?usp=pp_url&entry.111=...&entry.222=...
  //    Isi FORM_ID dengan bagian XXXXXXXX, dan nomor entry.xxx sesuai urutan pertanyaannya.
  // Cara cepat: cukup isi FORM_URL. Tombol "Isi formulir laporan" akan membuka Google Form ini.
  // Kalau FORM_ID dan ENTRY juga diisi, laporan bisa dikirim langsung dari website tanpa pindah tab.
  FORM_URL: "https://forms.gle/Z2Jgi2KnZNzUZ6nx8",
  FORM_ID: "",
  ENTRY: {
    lokasi: "",      // contoh: "entry.123456789"
    jenis: "",
    keterangan: "",
    nama: ""
  },

  // 2) (Opsional) Daftar "Laporan terbaru" di website.
  //    Di Google Sheet hasil form: File > Bagikan > Publikasikan ke web > pilih sheet jawaban > CSV > Publikasikan.
  //    Tempel link CSV-nya di sini. Kosongkan kalau tidak ingin laporan tampil publik.
  SHEET_CSV_URL: "",

  // 3) (Opsional) Nomor WhatsApp tim untuk tombol "Lapor via WhatsApp", format 628xxxxxxxxxx.
  WA_NUMBER: "6285317666957",

  // 4) Catatan kondisi terkini tiap Arkun (tampil di panel peta). Kosongkan jika belum ada.
  CATATAN: {
    "gku-2": "",
    "gku-3": "",
    "tb-1": "",
    "ipst": ""
  },
  CATATAN_TANGGAL: "" // contoh: "10 Desember 2026"
};
