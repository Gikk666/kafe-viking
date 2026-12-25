// =====================================================================
// belajar.js : halaman Belajar OOP yang bisa dicoba langsung
// Semua percobaan memakai class asli dari model.js, bukan tiruan.
// =====================================================================

const contohPesanan = new Pesanan();     // dipakai di langkah 6 dan 7
const laci = new Penyimpanan("kedai-belajar");
const objekBuatan = [];                  // object buatan pengunjung di langkah 1
const poli = { id: "iga", opsi: {} };    // menu yang dipilih di langkah 5

// Setiap langkah: penjelasan kru, kode, bagian yang dicoba, dan satu pertanyaan
const LANGKAH = [
  {
    judul: "Class dan object", kru: "runa",
    kata: "Class itu seperti cetakan kue, object adalah kuenya. Dari satu cetakan bisa jadi banyak kue dengan nama dan harga berbeda.",
    kode: `class Makanan extends Menu {
  constructor(id, nama, deskripsi, hargaDasar) {
    super(id, nama, deskripsi, hargaDasar);
  }
}

// membuat object baru dari class Makanan
const menuku = new Makanan("baru", nama, "-", harga);`,
    coba: () => `<label>Nama makanan <input data-isi="nama" value="Nasi Uduk" maxlength="30"></label>
      <label>Harga <input data-isi="harga" value="15000" inputmode="numeric"></label>
      <button class="tombol" data-b="buat">Buat object</button>
      <div class="rak" id="rak-objek">${rakObjek()}</div>`,
    awal: "Isi nama dan harga, lalu tekan Buat object.",
    tanya: "Iga Bakar Berserker itu class atau object?",
    pilihan: ["Class, karena punya nama", "Object, hasil dari class Makanan"], benar: 1
  },
  {
    judul: "Encapsulation", kru: "bjarni",
    kata: "Harga dasar kusimpan di laci terkunci. Siapa pun boleh bertanya harganya, tapi tidak bisa menggantinya dari luar.",
    kode: `class Menu {
  #hargaDasar;            // tanda # artinya private

  get hargaDasar() {      // getter, hanya untuk membaca
    return this.#hargaDasar;
  }
}

iga.hargaDasar;           // membaca
iga.hargaDasar = 1;       // mencoba mengganti`,
    coba: () => `<p>Coba dua-duanya ke object Iga Bakar Berserker.</p>
      <div class="rak"><button class="tombol" data-b="baca">Baca harga</button><button class="tombol tipis" data-b="ganti">Ganti jadi Rp1</button></div>`,
    awal: "Belum ada yang dicoba.",
    tanya: "Kenapa harga dasar dibuat private?",
    pilihan: ["Supaya tidak berubah tanpa sengaja dari luar class", "Supaya programnya berjalan lebih cepat"], benar: 0
  },
  {
    judul: "Inheritance", kru: "runa",
    kata: "Makanan, Minuman, dan Paket tidak menulis ulang nama dan harga. Semuanya diwarisi dari class Menu.",
    kode: `// disederhanakan supaya mudah dibaca
class Menu    { nama; deskripsi; #hargaDasar; }

class Makanan extends Menu { bisaPedas; }
class Minuman extends Menu { warna; selaluDingin; }
class Paket   extends Menu { isi; diskon; }`,
    coba: () => `<p>Pilih satu class untuk melihat mana yang warisan dan mana yang milik sendiri.</p>
      <div class="rak">${["Makanan", "Minuman", "Paket"].map(k => `<button class="pilih" data-b="waris" data-n="${k}">${k}</button>`).join("")}</div>`,
    awal: "Belum ada class yang dipilih.",
    tanya: "Kata kunci apa yang membuat Makanan mewarisi Menu?",
    pilihan: ["constructor", "extends", "return"], benar: 1
  },
  {
    judul: "Abstract class", kru: "ylva",
    kata: "Kalau kamu cuma bilang pesan 'menu', aku bingung mau membuat apa. Harus jelas dulu: makanan, minuman, atau paket.",
    kode: `class Menu {
  constructor(id, nama, deskripsi, hargaDasar) {
    if (new.target === Menu)      // dibuat langsung?
      throw new TypeError("Menu itu abstract, ...");
  }
}

new Menu("x", "Tes", "-", 1000);
new Makanan("x", "Tes", "-", 1000);`,
    coba: () => `<p>Coba buat object dari kedua class ini.</p>
      <div class="rak"><button class="tombol" data-b="abstrak">new Menu(...)</button><button class="tombol tipis" data-b="turunan">new Makanan(...)</button></div>`,
    awal: "Belum ada yang dicoba.",
    tanya: "Apa yang terjadi kalau new Menu(...) dijalankan?",
    pilihan: ["Jadi menu kosong", "Harganya otomatis nol", "Ditolak, karena Menu cuma kerangka"], benar: 2
  },
  {
    judul: "Polymorphism", kru: "bjarni",
    kata: "Perintahnya selalu sama, hitungHarga(). Tapi aku, Ylva, dan Runa menghitung dengan cara masing-masing.",
    kode: `menu.hitungHarga(opsi);   // perintahnya selalu sama

// versi Makanan
return hargaDasar + porsi + pedas;

// versi Minuman
return hargaDasar + ukuran + es;

// versi Paket
return hargaDasar * (1 - diskon);`,
    coba: () => cobaPoli(),
    awal: "", tanya: "Kalau isi variabel menu adalah object Paket, rumus mana yang dipakai?",
    pilihan: ["Versi Paket", "Versi Makanan", "Ketiganya dijumlahkan"], benar: 0
  },
  {
    judul: "Vector of object", kru: "ylva",
    kata: "Daftar pesanan itu seperti cangkir yang kujajarkan di meja. Pesanan baru selalu ditaruh paling belakang.",
    kode: `class Pesanan {
  #daftarItem = [];       // di C++: vector<ItemPesanan>

  tambah(menu, opsi) {
    this.#daftarItem.push(new ItemPesanan(menu, opsi));
  }

  hitungSubtotal() {      // dijumlahkan satu per satu
    return this.#daftarItem.reduce(
      (n, item) => n + item.hitungSubtotal(), 0);
  }
}`,
    coba: () => `<div class="rak">${["roti", "kopi", "sup"].map(id => `<button class="pilih" data-b="antre" data-n="${id}">+ ${kafe.cariMenu(id).nama}</button>`).join("")}
        <button class="pilih" data-b="kosong">Kosongkan</button></div><div class="rak" id="rak-antre">${rakAntre()}</div>`,
    awal: "Tekan salah satu menu untuk menambah isi daftar.",
    tanya: "Di C++, push() sama dengan fungsi apa?",
    pilihan: ["pop_back()", "push_back()", "size()"], benar: 1
  },
  {
    judul: "File handling", kru: "runa",
    kata: "Catatan pesanan disimpan supaya tidak hilang saat web ditutup. Object diubah jadi teks dulu, lalu dibaca lagi nanti.",
    kode: `// menyimpan: object menjadi teks
const teks = JSON.stringify(pesanan);
localStorage.setItem("kedai", teks);

// membuka: teks menjadi data lagi
const data = JSON.parse(localStorage.getItem("kedai"));`,
    coba: () => `<p>Isinya diambil dari daftar di langkah Vector of object.</p>
      <div class="rak"><button class="tombol" data-b="simpan">Simpan</button><button class="tombol tipis" data-b="buka">Buka lagi</button></div>`,
    awal: "Tekan Simpan dulu, baru Buka lagi.",
    tanya: "Fungsi mana yang mengubah object menjadi teks?",
    pilihan: ["JSON.parse", "JSON.stringify"], benar: 1
  }
];

let langkahAktif = 0;
const sudahBeres = new Set();

// ---------- Potongan tampilan ----------
const rakObjek = () => objekBuatan.map(o => `<div><b>${aman(o.nama)}</b><br>${rupiah(o.hitungHarga())}</div>`).join("");
const rakAntre = () => contohPesanan.daftarItem.map((item, i) =>
  `<div>${gambarMenu(item.menu)}[${i}] ${item.menu.nama}${item.jumlah > 1 ? ` x${item.jumlah}` : ""}</div>`).join("");

function cobaPoli() {
  const menu = kafe.cariMenu(poli.id);
  return `<div class="rak">${["iga", "madu", "badai"].map(id => `<button class="pilih" data-b="poli" data-n="${id}" aria-pressed="${id === poli.id}">
      ${gambarMenu(kafe.cariMenu(id), id === poli.id ? poli.opsi : {})}${kafe.cariMenu(id).kategori}</button>`).join("")}</div>
    <div class="opsi">${menu.daftarOpsi().map(o => `<select data-poli="${o.kunci}" aria-label="${o.label}">${o.pilihan.map((p, i) =>
      `<option value="${i}" ${poli.opsi[o.kunci] === i ? "selected" : ""}>${p.nama}</option>`).join("")}</select>`).join("")}</div>`;
}

function hasilPoli() {
  const menu = kafe.cariMenu(poli.id);
  const angka = n => n.toLocaleString("id-ID");
  const rincian = menu instanceof Paket
    ? `${angka(menu.hargaDasar)} x (1 - ${menu.diskon})`
    : [menu.hargaDasar, ...menu.daftarOpsi().map(o => o.pilihan[poli.opsi[o.kunci] ?? 0].tambah)].map(angka).join(" + ");
  hasil(`<b>${menu.nama}</b><br>${rincian} = <b>${rupiah(menu.hitungHarga(poli.opsi))}</b>`, "boleh",
    [1, { Makanan: 4, Minuman: 7, Paket: 10 }[menu.kategori]]);
}

// Tulis hasil percobaan dan nyalakan baris kode yang dipakai
function hasil(isi, jenis = "", baris = []) {
  const kotak = el("hasil-coba");
  kotak.className = "hasil " + jenis;
  kotak.innerHTML = isi;
  document.querySelectorAll("#belajar pre span").forEach((s, i) => s.classList.toggle("nyala", baris.includes(i + 1)));
  gerak(kotak, [{ opacity: 0.3 }, { opacity: 1 }]);
}

function mulaiBelajar() {
  const l = LANGKAH[langkahAktif];
  const warna = Object.keys(BAGIAN).find(k => BAGIAN[k].kru === l.kru);
  const baris = l.kode.split("\n").map(b => `<span>${aman(b).replace(/\/\/.*$/, "<em>$&</em>") || " "}</span>`).join("");
  el("belajar").innerHTML = `
    <div class="langkah" role="group" aria-label="Langkah belajar">${LANGKAH.map((x, i) =>
      `<button data-b="langkah" data-n="${i}" class="${sudahBeres.has(i) ? "beres" : ""}" ${i === langkahAktif ? 'aria-current="step"' : ""}>${i + 1}. ${x.judul}</button>`).join("")}</div>
    <div class="guru ${warna}">${wajah(l.kru)}<div><h3>${l.judul}</h3><p>${l.kata}</p></div></div>
    <div class="meja-kerja">
      <pre tabindex="0" aria-label="Contoh kode">${baris}</pre>
      <div class="coba"><div id="isi-coba" class="coba" style="padding:0">${l.coba()}</div><div id="hasil-coba" class="hasil" aria-live="polite">${l.awal}</div></div>
    </div>
    <div class="soal"><p>${l.tanya}</p>
      <div class="rak">${l.pilihan.map((p, i) => `<button class="pilih ${sudahBeres.has(langkahAktif) && i === l.benar ? "betul" : ""}" data-b="jawab" data-n="${i}">${p}</button>`).join("")}</div>
      <span id="tanggapan" aria-live="polite"></span></div>
    <div class="maju">
      <button class="tombol tipis" data-b="langkah" data-n="${langkahAktif - 1}" ${langkahAktif ? "" : "disabled"}>Sebelumnya</button>
      <button class="tombol" data-b="langkah" data-n="${langkahAktif + 1}" ${langkahAktif < LANGKAH.length - 1 ? "" : "disabled"}>Lanjut</button>
    </div>`;
  if (langkahAktif === 4) hasilPoli();
}

// ---------- Percobaan ----------
const COBA = {
  langkah: n => { langkahAktif = Number(n); mulaiBelajar(); gerak(document.querySelector(".guru"), [{ opacity: 0 }, { opacity: 1 }]); },

  jawab: (n, tombol) => {
    if (Number(n) !== LANGKAH[langkahAktif].benar) {
      el("tanggapan").textContent = "Belum tepat, tidak apa-apa. Coba baca lagi kodenya, lalu pilih jawaban lain.";
      return;
    }
    sudahBeres.add(langkahAktif);
    tombol.classList.add("betul");
    membal(tombol);
    document.querySelectorAll(".langkah button")[langkahAktif].classList.add("beres");
    el("tanggapan").textContent = sudahBeres.size === LANGKAH.length
      ? "Benar! Ketujuh langkah sudah selesai. Kru bangga sama kamu."
      : "Benar! Lanjut kalau sudah siap.";
  },

  buat: () => {
    const isi = nama => document.querySelector(`[data-isi="${nama}"]`).value.trim();
    const nama = isi("nama"), harga = Number(isi("harga").replace(/\./g, ""));
    if (!nama || !Number.isInteger(harga) || harga <= 0) return hasil("Isi nama, dan harga berupa angka lebih dari 0, ya.", "tolak");
    const objek = new Makanan("baru", nama, "-", harga); // object sungguhan
    objekBuatan.push(objek);
    if (objekBuatan.length > 4) objekBuatan.shift();
    el("rak-objek").innerHTML = rakObjek();
    membal(el("rak-objek").lastElementChild);
    hasil(`Object baru jadi! <b>${aman(objek.nama)}</b> dibuat dari class ${objek.kategori}. Coba buat satu lagi dengan nama lain.`, "boleh", [2, 3, 8]);
  },

  baca: () => hasil(`Boleh. Hasilnya <b>${kafe.cariMenu("iga").hargaDasar}</b>, dibaca lewat getter.`, "boleh", [4, 5, 9]),
  ganti: () => {
    "use strict"; // supaya percobaan mengganti harga menghasilkan error
    try { kafe.cariMenu("iga").hargaDasar = 1; }
    catch (galat) { hasil(`Ditolak dengan <code>${galat.name}</code>. Harganya tetap ${rupiah(kafe.cariMenu("iga").hargaDasar)}.`, "tolak", [2, 10]); }
  },

  waris: (kelas, tombol) => {
    tombol.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === tombol));
    const objek = kafe.daftarMenu.find(menu => menu.kategori === kelas);
    const milik = { Makanan: ["bisaPedas"], Minuman: ["warna", "selaluDingin"], Paket: ["isi", "diskon"] }[kelas];
    hasil(`Contoh object: <b>${objek.nama}</b>
      <p>Warisan dari Menu</p><div class="rak">${["nama", "deskripsi", "hargaDasar"].map(x => `<span>${x}</span>`).join("")}</div>
      <p>Milik ${kelas} sendiri</p><div class="rak">${milik.map(x => `<span class="milik">${x}</span>`).join("")}</div>`,
      "", [2, { Makanan: 4, Minuman: 5, Paket: 6 }[kelas]]);
  },

  abstrak: () => {
    try { new Menu("x", "Tes", "-", 1000); }
    catch (galat) { hasil(`Ditolak. Pesannya: <code>${galat.message}</code>`, "tolak", [3, 4, 8]); }
  },
  turunan: () => hasil(`Berhasil. Object <b>${new Makanan("x", "Tes", "-", 1000).nama}</b> jadi, karena Makanan adalah turunan yang lengkap.`, "boleh", [9]),

  poli: id => { poli.id = id; poli.opsi = {}; el("isi-coba").innerHTML = cobaPoli(); hasilPoli(); },

  antre: id => {
    contohPesanan.tambah(kafe.cariMenu(id), {});
    tampilAntre([5, 8, 9, 10]);
  },
  kosong: () => { contohPesanan.kosongkan(); tampilAntre([2]); },

  simpan: () => {
    if (contohPesanan.kosong) contohPesanan.tambah(kafe.cariMenu("roti"), {}, 2);
    laci.simpan(contohPesanan);
    hasil(`Tersimpan di browser sebagai teks:<br><code>${aman(JSON.stringify(contohPesanan))}</code>`, "boleh", [2, 3]);
  },
  buka: () => {
    const data = laci.muat();
    if (!data) return hasil("Belum ada yang disimpan. Tekan Simpan dulu, ya.", "tolak");
    const isi = data.map(x => `<div>${gambarMenu(kafe.cariMenu(x.id))}${kafe.cariMenu(x.id).nama} x${x.jumlah}</div>`);
    hasil(`Teksnya dibaca dan jadi data lagi. Muat ulang halaman pun datanya masih ada.<div class="rak">${isi.join("")}</div>`, "boleh", [6]);
  }
};

function tampilAntre(baris) {
  el("rak-antre").innerHTML = rakAntre();
  if (el("rak-antre").lastElementChild) membal(el("rak-antre").lastElementChild);
  hasil(contohPesanan.kosong ? "Daftarnya kosong lagi."
    : `Isi daftar: ${contohPesanan.daftarItem.length} item. Subtotal <b>${rupiah(contohPesanan.hitungSubtotal())}</b>.`, "boleh", baris);
}

document.getElementById("belajar").addEventListener("click", e => {
  const tombol = e.target.closest("[data-b]");
  if (tombol) COBA[tombol.dataset.b](tombol.dataset.n, tombol);
});
document.getElementById("belajar").addEventListener("change", e => {
  if (!e.target.dataset.poli) return;
  poli.opsi[e.target.dataset.poli] = Number(e.target.value);
  el("isi-coba").innerHTML = cobaPoli();
  hasilPoli();
});
