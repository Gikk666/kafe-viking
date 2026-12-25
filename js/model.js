// =====================================================================
// model.js : semua CLASS untuk Studi Kasus 14 (Pemesanan Restoran / Kafe)
//
// Hierarki  : Menu (abstract) -> Makanan, Minuman, Paket
// Pendukung : ItemPesanan, Pesanan, Meja, Transaksi, Laporan,
//             Penyimpanan, Kafe
// =====================================================================

const PAJAK = 0.10; // pajak restoran 10%
const rupiah = n => "Rp" + n.toLocaleString("id-ID");


// ---------------------------------------------------------------------
// 1. MENU : ABSTRACT CLASS (class induk), hanya kerangka
// ---------------------------------------------------------------------
class Menu {
  #hargaDasar; // tanda # = private, tidak bisa disentuh dari luar class

  constructor(id, nama, deskripsi, hargaDasar) {
    // new.target berisi class yang sedang dibuat objeknya
    if (new.target === Menu) throw new TypeError("Menu itu abstract, tidak bisa dibuat objeknya langsung.");
    this.id = id;
    this.nama = nama;
    this.deskripsi = deskripsi;
    this.#hargaDasar = hargaDasar;
  }

  // Getter: harga boleh dibaca, tapi tidak bisa diganti dari luar
  get hargaDasar() { return this.#hargaDasar; }

  // Method abstract: wajib dibuat ulang (override) di class turunan
  hitungHarga(opsi) { throw new Error("hitungHarga() wajib dibuat di class turunan."); }
  komentar(opsi)    { throw new Error("komentar() wajib dibuat di class turunan."); }
  gambar(opsi)      { throw new Error("gambar() wajib dibuat di class turunan."); }

  // Method biasa: diwarisi apa adanya oleh semua turunan
  get kategori() { return this.constructor.name; }
  daftarOpsi()   { return []; }
  labelOpsi(opsi = {}) {
    return this.daftarOpsi().map(o => o.pilihan[opsi[o.kunci] ?? 0].nama).join(", ");
  }
}


// ---------------------------------------------------------------------
// 2. MAKANAN : harga dasar + tambahan porsi + tambahan pedas
// ---------------------------------------------------------------------
class Makanan extends Menu {
  static PORSI = [{ nama: "Porsi prajurit", tambah: 0 }, { nama: "Porsi raksasa", tambah: 8000 }];
  static PEDAS = [{ nama: "Tidak pedas", tambah: 0 }, { nama: "Pedas", tambah: 0 }, { nama: "Pedas naga", tambah: 3000 }];

  constructor(id, nama, deskripsi, hargaDasar, bisaPedas = true) {
    super(id, nama, deskripsi, hargaDasar); // panggil constructor Menu
    this.bisaPedas = bisaPedas;
  }

  daftarOpsi() {
    const opsi = [{ kunci: "porsi", label: "Porsi", pilihan: Makanan.PORSI }];
    if (this.bisaPedas) opsi.push({ kunci: "pedas", label: "Level pedas", pilihan: Makanan.PEDAS });
    return opsi;
  }

  hitungHarga({ porsi = 0, pedas = 0 } = {}) {
    return this.hargaDasar + Makanan.PORSI[porsi].tambah + Makanan.PEDAS[pedas].tambah;
  }

  komentar({ porsi = 0, pedas = 0 } = {}) {
    if (pedas === 2) return "Pedas naga? Tolong tanda tangan dulu di sini. Bukan apa-apa, cuma surat wasiat.";
    if (porsi === 1) return "Porsi raksasa! Akhirnya ada yang menghargai panci besarku.";
    return `${this.nama}, siap! Asal kapalnya jangan goyang. Aku mual.`;
  }

  gambar({ porsi = 0, pedas = 0 } = {}) {
    return GAMBAR.makanan(this.id, porsi === 1, pedas);
  }
}


// ---------------------------------------------------------------------
// 3. MINUMAN : harga dasar + tambahan ukuran + tambahan es
// ---------------------------------------------------------------------
class Minuman extends Menu {
  static UKURAN = [{ nama: "Cangkir kayu", tambah: 0 }, { nama: "Tanduk besar", tambah: 5000 }];
  static SUHU   = [{ nama: "Hangat", tambah: 0 }, { nama: "Es gletser", tambah: 2000 }];

  constructor(id, nama, deskripsi, hargaDasar, warna, selaluDingin = false) {
    super(id, nama, deskripsi, hargaDasar);
    this.warna = warna;
    this.selaluDingin = selaluDingin;
  }

  daftarOpsi() {
    const opsi = [{ kunci: "ukuran", label: "Ukuran", pilihan: Minuman.UKURAN }];
    if (!this.selaluDingin) opsi.push({ kunci: "suhu", label: "Suhu", pilihan: Minuman.SUHU });
    return opsi;
  }

  hitungHarga({ ukuran = 0, suhu = 0 } = {}) {
    return this.hargaDasar + Minuman.UKURAN[ukuran].tambah + Minuman.SUHU[suhu].tambah;
  }

  komentar({ ukuran = 0, suhu = 0 } = {}) {
    if (ukuran === 1) return "Pakai tanduk, ya. Ingat, tanduk tidak bisa berdiri di meja. Jadi habiskan.";
    if (suhu === 1) return "Esnya dari gletser asli. Aku ketiduran di sana kemarin.";
    return `${this.nama}... sebentar... zzz... eh, sudah jadi.`;
  }

  gambar({ ukuran = 0, suhu = 0 } = {}) {
    return GAMBAR.minuman(this.warna, ukuran === 1, this.selaluDingin || suhu === 1);
  }
}


// ---------------------------------------------------------------------
// 4. PAKET : jumlah harga semua isi - diskon
//    Isinya adalah kumpulan objek Menu lain
// ---------------------------------------------------------------------
class Paket extends Menu {
  constructor(id, nama, deskripsi, isi, diskon) {
    // Tiap isi menghitung harganya sendiri, lalu dijumlahkan
    super(id, nama, deskripsi, isi.reduce((total, menu) => total + menu.hitungHarga(), 0));
    this.isi = isi;
    this.diskon = diskon; // contoh: 0.15 artinya 15%
  }

  get hemat() { return this.hargaDasar - this.hitungHarga(); }

  hitungHarga() { return Math.round(this.hargaDasar * (1 - this.diskon)); }

  komentar() { return `Hemat ${rupiah(this.hemat)}! Ini jarahan paling sukses sepanjang karierku!`; }

  labelOpsi() { return this.isi.map(menu => menu.nama).join(" + "); }

  gambar() { return GAMBAR.paket(this.isi.map(menu => menu.gambar())); }
}


// ---------------------------------------------------------------------
// 5. ITEM PESANAN : satu baris di dalam bill
// ---------------------------------------------------------------------
class ItemPesanan {
  constructor(menu, opsi = {}, jumlah = 1) {
    this.menu = menu;
    this.opsi = opsi;
    this.jumlah = jumlah;
  }

  // Menu yang sama dengan pilihan yang sama dianggap satu baris
  get kunci() { return this.menu.id + JSON.stringify(this.opsi); }

  // Tidak perlu tahu ini Makanan, Minuman, atau Paket. Inilah POLYMORPHISM.
  hitungSubtotal() { return this.menu.hitungHarga(this.opsi) * this.jumlah; }
}


// ---------------------------------------------------------------------
// 6. PESANAN : daftar item milik satu meja
//    #daftarItem sama seperti vector<ItemPesanan> di C++
// ---------------------------------------------------------------------
class Pesanan {
  #daftarItem = [];

  get daftarItem() { return [...this.#daftarItem]; } // kirim salinan, data asli aman
  get kosong()     { return this.#daftarItem.length === 0; }

  tambah(menu, opsi, jumlah = 1) {
    const baru = new ItemPesanan(menu, opsi, jumlah);
    const lama = this.#daftarItem.find(item => item.kunci === baru.kunci);
    if (lama) lama.jumlah += jumlah;
    else this.#daftarItem.push(baru); // sama seperti push_back()
  }

  ubahJumlah(kunci, selisih) {
    const item = this.#daftarItem.find(i => i.kunci === kunci);
    if (item) item.jumlah += selisih;
    this.#daftarItem = this.#daftarItem.filter(i => i.jumlah > 0);
  }

  hitungSubtotal() { return this.#daftarItem.reduce((n, item) => n + item.hitungSubtotal(), 0); }
  hitungPajak()    { return Math.round(this.hitungSubtotal() * PAJAK); }
  hitungTotal()    { return this.hitungSubtotal() + this.hitungPajak(); }
  hitungHemat()    { return this.#daftarItem.reduce((n, i) => n + (i.menu.hemat ?? 0) * i.jumlah, 0); }

  // JavaScript tidak punya destructor seperti ~Pesanan() di C++,
  // jadi bersih-bersihnya dikerjakan lewat method ini.
  kosongkan() { this.#daftarItem = []; }

  toJSON() { return this.#daftarItem.map(i => ({ id: i.menu.id, opsi: i.opsi, jumlah: i.jumlah })); }
}


// ---------------------------------------------------------------------
// 7. MEJA : setiap meja (perisai di kapal) punya satu objek Pesanan
// ---------------------------------------------------------------------
class Meja {
  constructor(nomor, kursi) {
    this.nomor = nomor;
    this.kursi = kursi;
    this.pesanan = new Pesanan();
  }

  get terisi() { return !this.pesanan.kosong; }
}


// ---------------------------------------------------------------------
// 8. TRANSAKSI : bill yang sudah dibayar, isinya tidak bisa diubah lagi
// ---------------------------------------------------------------------
class Transaksi {
  constructor({ nomor, waktu, meja, baris, subtotal, pajak, total, bayar }) {
    const angka = [meja, subtotal, pajak, total, bayar, ...baris.flatMap(b => [b.jumlah, b.subtotal])];
    if (!angka.every(Number.isFinite) || Number.isNaN(Date.parse(waktu))) {
      throw new TypeError("Data transaksi tidak lengkap.");
    }
    Object.assign(this, { nomor, waktu, meja, baris, subtotal, pajak, total, bayar });
    Object.freeze(this); // kunci objek
  }

  get kembalian() { return this.bayar - this.total; }

  // Static method: membuat Transaksi dari meja yang sedang dibayar
  static dariMeja(meja, uang, nomor) {
    const p = meja.pesanan;
    return new Transaksi({
      nomor, meja: meja.nomor, waktu: new Date().toISOString(), bayar: uang,
      subtotal: p.hitungSubtotal(), pajak: p.hitungPajak(), total: p.hitungTotal(),
      baris: p.daftarItem.map(i => ({
        nama: i.menu.nama, kategori: i.menu.kategori, opsi: i.menu.labelOpsi(i.opsi),
        jumlah: i.jumlah, subtotal: i.hitungSubtotal()
      }))
    });
  }
}


// ---------------------------------------------------------------------
// 9. LAPORAN : mengolah semua transaksi menjadi laporan penjualan
// ---------------------------------------------------------------------
class Laporan {
  #daftarTransaksi = [];

  get daftarTransaksi() { return [...this.#daftarTransaksi]; }
  get kosong()          { return this.#daftarTransaksi.length === 0; }

  tambah(transaksi) { this.#daftarTransaksi.push(transaksi); }
  ganti(daftar)     { this.#daftarTransaksi = [...daftar]; }

  hitungPenjualan() { return this.#daftarTransaksi.reduce((n, t) => n + t.subtotal, 0); }
  hitungPajak()     { return this.#daftarTransaksi.reduce((n, t) => n + t.pajak, 0); }

  // Jumlahkan sesuatu dari tiap baris bill, dikelompokkan menurut kunci
  #kelompokkan(kunci, nilai) {
    const hasil = {};
    for (const t of this.#daftarTransaksi)
      for (const b of t.baris) hasil[b[kunci]] = (hasil[b[kunci]] ?? 0) + b[nilai];
    return Object.entries(hasil).sort((a, b) => b[1] - a[1]);
  }
  perKategori() { return this.#kelompokkan("kategori", "subtotal"); }
  terlaris()    { return this.#kelompokkan("nama", "jumlah").slice(0, 5); }

  // Isi file laporan .txt
  keTeks() {
    const garis = "-".repeat(46);
    return [
      "LAPORAN PENJUALAN KEDAI KAPAK TUMPUL", garis,
      `Jumlah transaksi : ${this.#daftarTransaksi.length}`,
      `Total penjualan  : ${rupiah(this.hitungPenjualan())}`,
      `Pajak terkumpul  : ${rupiah(this.hitungPajak())}`, garis,
      ...this.perKategori().map(([nama, n]) => `${nama.padEnd(17)}: ${rupiah(n)}`), garis,
      ...this.#daftarTransaksi.map(t =>
        `${t.nomor}  meja ${t.meja}  ${new Date(t.waktu).toLocaleString("id-ID")}  ${rupiah(t.total)}`)
    ].join("\r\n");
  }
}


// ---------------------------------------------------------------------
// 10. PENYIMPANAN : FILE HANDLING versi web
//     Otomatis tersimpan di browser, bisa juga jadi file di laptop
// ---------------------------------------------------------------------
class Penyimpanan {
  #kunci;
  constructor(kunci) { this.#kunci = kunci; }

  simpan(data) {
    try { localStorage.setItem(this.#kunci, JSON.stringify(data)); }
    catch { console.warn("Browser menolak menyimpan data."); }
  }

  muat() {
    try { return JSON.parse(localStorage.getItem(this.#kunci)); }
    catch { return null; }
  }

  // Mirip ofstream di C++: menulis file
  unduh(namaFile, isi) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([isi]));
    link.download = namaFile;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  // Mirip ifstream di C++: membaca file
  async bacaFile(file) { return JSON.parse(await file.text()); }
}


// ---------------------------------------------------------------------
// 11. KAFE : class utama yang menyatukan semua objek di atas
// ---------------------------------------------------------------------
class Kafe {
  constructor() {
    this.daftarMenu = Kafe.#buatDaftarMenu(); // campuran Makanan, Minuman, Paket
    this.daftarMeja = [2, 2, 4, 4, 4, 6, 6, 8].map((kursi, i) => new Meja(i + 1, kursi));
    this.laporan = new Laporan();
    this.penyimpanan = new Penyimpanan("kedai-kapak-tumpul");
  }

  static #buatDaftarMenu() {
    const iga   = new Makanan("iga", "Iga Bakar Berserker", "Iga sapi bakar madu. Dimakan pakai tangan, sambil teriak juga boleh.", 45000);
    const paha  = new Makanan("paha", "Paha Ayam Jarl", "Paha ayam utuh dengan tulang besar, persis seperti di anime.", 26000);
    const sup   = new Makanan("sup", "Sup Ikan Fjord", "Ikan, kentang, dan wortel dalam kuah susu hangat.", 28000);
    const nasi  = new Makanan("nasi", "Nasi Goreng Perisai", "Nasi goreng dengan telur ceplok bulat sempurna di tengahnya.", 22000);
    const roti  = new Makanan("roti", "Roti Kapak", "Roti panggang mentega berbentuk kapak. Lebih tajam dari kapak kami.", 16000, false);
    const gulung = new Makanan("gulung", "Gulungan Kayu Manis", "Roti gulung kayu manis dengan siraman gula leleh.", 18000, false);

    const madu   = new Minuman("madu", "Madu Valhalla", "Madu, jahe, dan lemon. Tanpa alkohol.", 14000, "#FFB627");
    const kopi   = new Minuman("kopi", "Kopi Ragnarok", "Kopi hitam pekat untuk begadang sampai dunia kiamat.", 12000, "#4A2A18");
    const coklat = new Minuman("coklat", "Cokelat Beruang", "Cokelat panas kental, cocok sebelum tidur panjang.", 16000, "#8B4A2B");
    const aurora = new Minuman("aurora", "Susu Aurora", "Susu dingin dengan bunga telang dan stroberi.", 17000, "#B79CF2", true);

    return [
      iga, paha, sup, nasi, roti, gulung,
      madu, kopi, coklat, aurora,
      new Paket("gagal", "Paket Gagal Merampok", "Sarapan untuk kru yang pulang dengan tangan kosong.", [roti, kopi], 0.10),
      new Paket("badai", "Paket Terjang Badai", "Yang hangat-hangat untuk cuaca buruk.", [sup, madu], 0.15),
      new Paket("kapal", "Paket Satu Kapal", "Untuk ramai-ramai. Bayarnya patungan, ya.", [iga, paha, madu, aurora], 0.20)
    ];
  }

  cariMenu(id) { return this.daftarMenu.find(menu => menu.id === id); }

  // Cek uang -> buat transaksi -> masuk laporan -> kosongkan meja
  bayar(meja, uang) {
    if (meja.pesanan.kosong) throw new Error("Meja ini belum punya pesanan.");
    if (!(uang >= meja.pesanan.hitungTotal())) throw new Error("Uangnya masih kurang.");
    const nomor = "KKT-" + String(this.laporan.daftarTransaksi.length + 1).padStart(3, "0");
    const transaksi = Transaksi.dariMeja(meja, uang, nomor);
    this.laporan.tambah(transaksi);
    meja.pesanan.kosongkan();
    this.simpan();
    return transaksi;
  }

  toJSON() {
    return {
      meja: this.daftarMeja.map(m => ({ nomor: m.nomor, pesanan: m.pesanan })),
      transaksi: this.laporan.daftarTransaksi
    };
  }

  simpan() { this.penyimpanan.simpan(this); }

  muat() {
    const data = this.penyimpanan.muat();
    if (data) try { this.pakaiData(data); } catch { console.warn("Data lama rusak, mulai dari kosong."); }
  }

  // Mengubah data biasa (hasil baca file) kembali menjadi objek
  pakaiData(data) {
    if (!Array.isArray(data?.transaksi) || !Array.isArray(data?.meja)) {
      throw new TypeError("File ini bukan data Kedai Kapak Tumpul.");
    }
    this.laporan.ganti(data.transaksi.map(t => new Transaksi(t)));
    for (const meja of this.daftarMeja) {
      meja.pesanan.kosongkan();
      const isi = data.meja.find(m => m.nomor === meja.nomor)?.pesanan ?? [];
      for (const { id, opsi, jumlah } of isi) {
        const menu = this.cariMenu(id);
        if (!menu || !Number.isInteger(jumlah) || jumlah < 1) continue;
        // Pilihan yang tidak dikenal dikembalikan ke pilihan pertama (0)
        const aman = menu.daftarOpsi().map(o => [o.kunci, o.pilihan[opsi?.[o.kunci]] ? Number(opsi[o.kunci]) : 0]);
        meja.pesanan.tambah(menu, Object.fromEntries(aman), jumlah);
      }
    }
  }
}
