/* Data produk katalog. Edit array ini untuk menambah/mengubah produk —
   tidak perlu menyentuh HTML sama sekali. */
const PRODUCTS = [
  {
    id: "tas-anyaman-pandan",
    nama: "Tas Anyaman Pandan",
    kategori: "Tas & Dompet",
    harga: 145000,
    bahan: "Daun pandan, kulit sintetis",
    deskripsi: "Tas jinjing harian dengan anyaman pandan rapat dan lapisan dalam kain kanvas.",
    icon: "bag"
  },
  {
    id: "dompet-rotan-mini",
    nama: "Dompet Rotan Mini",
    kategori: "Tas & Dompet",
    harga: 65000,
    bahan: "Rotan, kancing kayu",
    deskripsi: "Dompet ringkas untuk kartu dan uang tunai, anyaman rotan halus dengan kancing kayu.",
    icon: "wallet"
  },
  {
    id: "keranjang-bambu-serbaguna",
    nama: "Keranjang Bambu Serbaguna",
    kategori: "Peralatan Rumah",
    harga: 98000,
    bahan: "Bambu apus",
    deskripsi: "Keranjang penyimpanan multifungsi, cocok untuk buah, mainan, atau perlengkapan mandi.",
    icon: "basket"
  },
  {
    id: "tudung-saji-anyam",
    nama: "Tudung Saji Anyam",
    kategori: "Peralatan Rumah",
    harga: 52000,
    bahan: "Bambu, pewarna alami",
    deskripsi: "Tudung saji dengan motif anyam ganda, menjaga makanan tetap higienis dan bersirkulasi udara.",
    icon: "dome"
  },
  {
    id: "tikar-pandan-klasik",
    nama: "Tikar Pandan Klasik",
    kategori: "Peralatan Rumah",
    harga: 175000,
    bahan: "Daun pandan pilihan",
    deskripsi: "Tikar lipat ukuran 140x200cm, motif anyam dua warna, ringan dan mudah digulung.",
    icon: "mat"
  },
  {
    id: "lampu-gantung-rotan",
    nama: "Lampu Gantung Rotan",
    kategori: "Dekorasi",
    harga: 210000,
    bahan: "Rotan, kabel listrik SNI",
    deskripsi: "Lampu gantung dengan kap anyaman rotan bulat, menghasilkan cahaya berbayang lembut.",
    icon: "lamp"
  },
  {
    id: "hiasan-dinding-matahari",
    nama: "Hiasan Dinding Motif Matahari",
    kategori: "Dekorasi",
    harga: 87000,
    bahan: "Bambu, tali eceng gondok",
    deskripsi: "Hiasan dinding diameter 40cm dengan motif matahari, cocok untuk ruang tamu bergaya alami.",
    icon: "sun"
  },
  {
    id: "topi-anyam-lebar",
    nama: "Topi Anyam Bertepi Lebar",
    kategori: "Aksesoris",
    harga: 72000,
    bahan: "Daun pandan, pita katun",
    deskripsi: "Topi pelindung matahari dengan tepi lebar dan pita katun yang bisa diganti warnanya.",
    icon: "hat"
  },
  {
    id: "gelang-eceng-gondok",
    nama: "Gelang Anyam Eceng Gondok",
    kategori: "Aksesoris",
    harga: 25000,
    bahan: "Eceng gondok kering, tali kulit",
    deskripsi: "Gelang tangan tipis dengan pengunci tali kulit, ringan untuk dipakai sehari-hari.",
    icon: "bracelet"
  }
];

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}
