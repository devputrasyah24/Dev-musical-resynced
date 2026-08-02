/* =========================================================
   Dev Musical — Data Produk
   Sumber tunggal data katalog, dipakai di beranda, katalog,
   dan transaksi.
   ========================================================= */

const PRODUCTS = [
  {
    id: "amp-marshall",
    kategori: "Amplifier",
    nama: "Marshall MG Series Combo Amp",
    harga: 3500000,
    stok: "Tersedia",
    img: "assets/Amplifier.jpg",
    deskripsi: "Ampli combo 30 watt dengan karakter tone khas Marshall. Cocok untuk latihan di rumah maupun sesi rekaman kecil, dilengkapi channel clean dan gain bawaan."
  },
  {
    id: "biola-klasik",
    kategori: "Alat Musik Gesek",
    nama: "Biola Klasik Mandalika 4/4",
    harga: 1250000,
    stok: "Tersedia",
    img: "assets/BiolaKlasik.jpg",
    deskripsi: "Paket biola ukuran penuh (4/4) lengkap dengan hardcase, busur, rosin, dan sertifikat keaslian. Pilihan tepat untuk pemula hingga tingkat menengah."
  },
  {
    id: "drum-pdp",
    kategori: "Perkusi",
    nama: "Drum Set PDP Rock Series",
    harga: 8750000,
    stok: "Stok Terbatas",
    img: "assets/Drumset.jpg",
    deskripsi: "Drum set 5-piece lengkap dengan cymbal, hi-hat, dan hardware. Suara tebal dan bertenaga, ideal untuk latihan band maupun panggung kecil."
  },
  {
    id: "gitar-listrik-rock",
    kategori: "Gitar Elektrik",
    nama: "Gitar Elektrik Signature Stripe",
    harga: 6200000,
    stok: "Tersedia",
    img: "assets/GuitarRock.jpg",
    deskripsi: "Gitar elektrik body tipis dengan neck ramping, dilengkapi pickup humbucker bertenaga untuk karakter suara rock yang agresif."
  },
  {
    id: "piano-digital",
    kategori: "Keyboard & Piano",
    nama: "Piano Digital 88 Tuts",
    harga: 5400000,
    stok: "Tersedia",
    img: "assets/KeyboardPiano.jpg",
    deskripsi: "Piano digital 88 tuts hammer-action dengan sentuhan senada piano akustik. Dilengkapi speaker built-in dan music rest."
  },
  {
    id: "multi-efek-nux",
    kategori: "Aksesoris & Efek",
    nama: "Multi Efek Gitar MG-300",
    harga: 1850000,
    stok: "Tersedia",
    img: "assets/Multieffect.jpg",
    deskripsi: "Prosesor efek gitar all-in-one dengan ratusan preset amp dan efek, layar warna, serta ekspresi pedal built-in."
  },
  {
    id: "saxophone-alto",
    kategori: "Alat Musik Tiup",
    nama: "Saksofon Alto Vintage Finish",
    harga: 12500000,
    stok: "Stok Terbatas",
    img: "assets/saxepon.jpg",
    deskripsi: "Saksofon alto dengan finishing vintage antique, proyeksi suara hangat, cocok untuk pemain jazz maupun pemula serius."
  },
  {
    id: "gitar-akustik-mahogany",
    kategori: "Gitar Akustik",
    nama: "Gitar Akustik Mahogany Dreadnought",
    harga: 2100000,
    stok: "Tersedia",
    img: "assets/gitarmahogany.jpg",
    deskripsi: "Bodi mahogany solid menghasilkan tone hangat dan seimbang, tersedia dalam ukuran dreadnought dan grand auditorium."
  },
  {
    id: "ukulele-soprano",
    kategori: "Alat Musik Petik",
    nama: "Ukulele Soprano Klasik",
    harga: 750000,
    stok: "Tersedia",
    img: "assets/ukulele.jpg",
    deskripsi: "Ukulele soprano ringan dengan suara ceria, pilihan favorit untuk pemula yang baru mulai belajar alat musik petik."
  }
];

function formatRupiah(num){
  return "Rp " + num.toLocaleString("id-ID");
}
