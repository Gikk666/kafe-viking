// =====================================================================
// app.js : menghubungkan class di model.js dengan tampilan web
// Tidak ada rumus harga di sini. Semua hitungan diminta ke objeknya.
// =====================================================================

const kafe = new Kafe();
kafe.muat(); // ambil data yang tersimpan di browser

let mejaAktif = kafe.daftarMeja[0];
const saringan = { kategori: "Semua", kata: "" };

// ---------- Kru yang bertugas di tiap kategori ----------
const BAGIAN = {
  Makanan: { kru: "bjarni", nama: "Bjarni, juru masak", kata: "Bjarni gampang mabuk laut, jadi dia paling betah di dapur. Masakannya selalu hangat.",
    sapa: ["Halo! Hari ini aku masak sup ikan. Baunya sampai ke tiang layar.", "Jenggot ini rahasia dapurku. Bukan bumbunya, ya. Cuma penyemangat.", "Kalau kapalnya goyang, pegang mangkukmu dulu, baru pegang kursi."] },
  Minuman: { kru: "ylva", nama: "Ylva, peracik minuman", kata: "Ylva hafal semua resep, bahkan saat setengah tidur.",
    sapa: ["Hm? Oh, halo... Mau yang hangat atau yang dingin?", "Aku tidak tidur. Aku cuma mengecek kelopak mataku dari dalam.", "Madu Valhalla paling enak diminum pelan-pelan, sambil lihat gunung."] },
  Paket: { kru: "runa", nama: "Runa, kapten", kata: "Runa suka memilihkan menu yang cocok. Paket selalu lebih hemat.",
    sapa: ["Halo, aku Runa! Helmnya kebesaran, tapi semangatku pas.", "Kapal ini tidak pernah tersesat. Kadang cuma ambil jalan yang lebih indah.", "Bingung pilih apa? Coba Paket Satu Kapal kalau datang ramai-ramai."] }
};

// ---------- Fungsi bantu ----------
const el = id => document.getElementById(id);
const aman = teks => String(teks).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tanggal = w => new Date(w).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });
const gambarMenu = (menu, opsi) =>
  `<svg viewBox="0 0 ${menu instanceof Paket ? menu.isi.length * 88 + 12 : 100} 100" aria-hidden="true">${menu.gambar(opsi)}</svg>`;

// Kotak celetukan kru di bawah layar
let jeda;
function celetuk(kru, nama, kata) {
  el("celetuk").innerHTML = `${wajah(kru)}<p><b>${nama}</b>${aman(kata)}</p>`;
  el("celetuk").classList.add("muncul");
  clearTimeout(jeda);
  jeda = setTimeout(() => el("celetuk").classList.remove("muncul"), 3200);
}
const kataRuna = kata => celetuk("runa", BAGIAN.Paket.nama, kata);

// Gerakan halus. Tidak dijalankan kalau pengguna memilih "kurangi gerakan".
const tenang = matchMedia("(prefers-reduced-motion: reduce)");
const gerak = (elemen, bingkai, lama = 350) => { if (!tenang.matches) elemen.animate(bingkai, { duration: lama, easing: "ease-out" }); };
const membal = elemen => gerak(elemen, [{ transform: "scale(.9)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }]);

// Gambar pesanan melayang ke bill
function terbangKeBill(gambar) {
  if (tenang.matches) return;
  const bilah = el("bilah-bill"); // di HP, bill ada di bilah bawah
  const tujuan = getComputedStyle(bilah).display === "none" ? el("bill") : bilah;
  const a = gambar.getBoundingClientRect(), b = tujuan.getBoundingClientRect();
  const salinan = gambar.cloneNode(true);
  salinan.classList.add("terbang");
  Object.assign(salinan.style, { left: a.left + "px", top: a.top + "px", width: a.width + "px" });
  document.body.append(salinan);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = Math.min(b.top + 60, innerHeight - 30) - a.top - a.height / 2;
  salinan.animate([
    { transform: "none" },
    { transform: `translate(${x * 0.5}px, ${y * 0.5 - 90}px) scale(.8)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${x}px, ${y}px) scale(.25)`, opacity: 0 }
  ], { duration: 650, easing: "ease-in-out" }).onfinish = () => salinan.remove();
}

// ---------- Meja: perisai di sisi kapal ----------
function tampilMeja() {
  el("daftar-meja").innerHTML = kafe.daftarMeja.map(m => `
    <button class="perisai ${m.terisi ? "terisi" : ""}" data-meja="${m.nomor}" aria-pressed="${m === mejaAktif}"
      aria-label="Meja ${m.nomor}, ${m.kursi} kursi, ${m.terisi ? "ada pesanan" : "kosong"}"><span>${m.nomor}</span></button>`).join("");
}

// Kotak dialog di bawah kapal
function bicara(kru, kata) {
  el("nama-kru").textContent = Object.values(BAGIAN).find(b => b.kru === kru).nama;
  el("kata-kru").textContent = kata;
  gerak(el("kata-kru"), [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }]);
  gerak(document.querySelector(`.kru[data-kru="${kru}"]`),
    [{ transform: "none" }, { transform: "translateY(-16px)" }, { transform: "none" }, { transform: "translateY(-6px)" }, { transform: "none" }], 600);
}

function sapaMeja(awal) {
  const m = mejaAktif;
  bicara("runa", awal
    ? "Selamat datang di kapal! Pilih perisai untuk duduk, satu perisai untuk satu meja. Kamu juga boleh menyapa kami, tinggal tekan orangnya."
    : m.terisi
      ? `Meja ${m.nomor} sudah pesan ${rupiah(m.pesanan.hitungTotal())}. Mau tambah lagi, atau langsung bayar?`
      : `Meja ${m.nomor}, muat ${m.kursi} orang. Silakan pilih menu di bawah, santai saja.`);
}

function sapaKru(kru) {
  const bagian = Object.values(BAGIAN).find(b => b.kru === kru);
  bagian.giliran = ((bagian.giliran ?? -1) + 1) % bagian.sapa.length;
  bicara(kru, bagian.sapa[bagian.giliran]);
}

// ---------- Daftar menu ----------
const pilihanOpsi = menu => menu.daftarOpsi().map(o => `
  <select data-opsi="${o.kunci}" aria-label="${o.label} ${menu.nama}">
    ${o.pilihan.map((p, i) => `<option value="${i}">${p.nama}${p.tambah ? " +" + p.tambah / 1000 + "rb" : ""}</option>`).join("")}
  </select>`).join("");

function tampilMenu() {
  el("saring-kategori").innerHTML = ["Semua", ...Object.keys(BAGIAN)].map(k =>
    `<button data-kategori="${k}" aria-pressed="${k === saringan.kategori}">${k}</button>`).join("");

  const cocok = kafe.daftarMenu.filter(menu =>
    (saringan.kategori === "Semua" || menu.kategori === saringan.kategori) &&
    (menu.nama + menu.deskripsi).toLowerCase().includes(saringan.kata.trim().toLowerCase()));

  // gambar(), hitungHarga(), dan daftarOpsi() dipanggil dengan cara yang sama
  // untuk semua menu, apa pun class-nya. Inilah polymorphism.
  el("daftar-menu").innerHTML = Object.entries(BAGIAN).map(([kategori, bagian]) => {
    const isi = cocok.filter(menu => menu.kategori === kategori);
    if (!isi.length) return "";
    return `<section class="bab ${kategori}">
      <div class="bab-kepala">${wajah(bagian.kru)}<div><h2>${kategori}</h2><p>${bagian.kata}</p></div></div>
      <ul class="panel-menu">${isi.map(menu => `
        <li class="panel" data-menu="${menu.id}">
          <div class="panel-gambar">${gambarMenu(menu)}</div>
          <div class="panel-isi">
            <h3>${menu.nama}</h3>
            <p>${menu.deskripsi}</p>
            ${menu instanceof Paket ? `<p class="isi-paket">${menu.labelOpsi()}</p>` : `<div class="opsi">${pilihanOpsi(menu)}</div>`}
            <div class="panel-bawah">
              <span class="harga"><span data-harga>${rupiah(menu.hitungHarga())}</span>${menu.hemat ? `<s>${rupiah(menu.hargaDasar)}</s>` : ""}</span>
              <button class="tombol" data-aksi="tambah" aria-label="Pesan ${menu.nama}">Pesan</button>
            </div>
          </div>
        </li>`).join("")}</ul></section>`;
  }).join("") || `<div class="kosong">${wajah("ylva")}<p>Tidak ada menu "${aman(saringan.kata)}". Coba kata lain, atau pilih kategori Semua.</p></div>`;
}

// Baca pilihan porsi, pedas, ukuran, dan suhu dari elemen select
const bacaOpsi = wadah => Object.fromEntries(
  [...wadah.querySelectorAll("[data-opsi]")].map(s => [s.dataset.opsi, Number(s.value)]));

// ---------- Bill ----------
function tampilBill() {
  const p = mejaAktif.pesanan;
  el("bilah-bill").hidden = p.kosong;
  el("bilah-bill").innerHTML = `<span>Lihat bill meja ${mejaAktif.nomor}</span><span>${rupiah(p.hitungTotal())}</span>`;
  el("bill").innerHTML = `<h2>Bill meja ${mejaAktif.nomor}</h2>` + (p.kosong
    ? `<p class="bill-kosong">Belum ada pesanan. Tekan Pesan pada menu yang kamu mau.</p>`
    : `<ul>${p.daftarItem.map(item => `
        <li data-kunci="${aman(item.kunci)}">
          <b>${item.menu.nama}</b><span>${rupiah(item.hitungSubtotal())}</span>
          <small>${item.menu.labelOpsi(item.opsi)}</small>
          <div class="jumlah">
            <button data-ubah="-1" aria-label="Kurangi ${item.menu.nama}">&minus;</button><span>${item.jumlah}</span>
            <button data-ubah="1" aria-label="Tambah ${item.menu.nama}">+</button>
          </div>
        </li>`).join("")}</ul>
      <dl class="rincian">
        <dt>Subtotal</dt><dd>${rupiah(p.hitungSubtotal())}</dd>
        <dt>Pajak restoran 10%</dt><dd>${rupiah(p.hitungPajak())}</dd>
        ${p.hitungHemat() ? `<dt class="hemat">Sudah hemat dari paket</dt><dd class="hemat">${rupiah(p.hitungHemat())}</dd>` : ""}
        <dt class="total">Total</dt><dd class="total">${rupiah(p.hitungTotal())}</dd>
      </dl>
      <button class="tombol penuh" data-aksi="buka-bayar">Bayar</button>`);
}

function segarkan() {
  kafe.simpan();
  tampilMeja();
  tampilBill();
}

// ---------- Bayar dan struk ----------
function bukaBayar() {
  const total = mejaAktif.pesanan.hitungTotal();
  const cepat = [...new Set([total, ...[20000, 50000, 100000].map(k => Math.ceil(total / k) * k)])].sort((a, b) => a - b);
  el("dialog").innerHTML = `
    <form>
      <h2>Bayar meja ${mejaAktif.nomor}</h2>
      <p>Totalnya <b>${rupiah(total)}</b>.</p>
      <label for="uang">Uang yang diterima</label>
      <input id="uang" inputmode="numeric" autocomplete="off">
      <div class="opsi">${cepat.map(n => `<button type="button" class="tombol tipis" data-uang="${n}">${n === total ? "Uang pas" : rupiah(n)}</button>`).join("")}</div>
      <p class="info-bayar" id="info-bayar" aria-live="polite"></p>
      <div class="aksi">
        <button class="tombol" id="tombol-bayar" disabled>Bayar</button>
        <button type="button" class="tombol tipis" data-aksi="tutup">Batal</button>
      </div>
    </form>`;
  el("dialog").showModal();
}

const bacaUang = () => Number(el("uang").value.replace(/\D/g, ""));

function cekUang() {
  const uang = bacaUang();
  const selisih = uang - mejaAktif.pesanan.hitungTotal();
  el("uang").value = uang ? uang.toLocaleString("id-ID") : "";
  el("info-bayar").textContent = !uang ? "" : selisih < 0 ? `Masih kurang ${rupiah(-selisih)}` : `Kembalian ${rupiah(selisih)}`;
  el("tombol-bayar").disabled = selisih < 0;
}

function prosesBayar() {
  try {
    const transaksi = kafe.bayar(mejaAktif, bacaUang());
    segarkan();
    sapaMeja();
    tampilStruk(transaksi);
  } catch (galat) { el("info-bayar").textContent = galat.message; }
}

function tampilStruk(t) {
  const baris = (kiri, kanan, kelas = "") => `<tr class="${kelas}"><td>${kiri}</td><td class="angka">${rupiah(kanan)}</td></tr>`;
  el("dialog").innerHTML = `
    <div class="struk">
      <h2>Kedai Kapak Tumpul</h2>
      <p>${aman(t.nomor)}, meja ${t.meja}<br>${tanggal(t.waktu)}</p>
      <table>
        ${t.baris.map(b => baris(`${b.jumlah} x ${aman(b.nama)}<br><small>${aman(b.opsi)}</small>`, b.subtotal)).join("")}
        ${baris("Subtotal", t.subtotal)}${baris("Pajak restoran 10%", t.pajak)}${baris("Total", t.total, "tebal")}
        ${baris("Uang diterima", t.bayar)}${baris("Kembalian", t.kembalian)}
      </table>
      <p>Terima kasih. Kapaknya jangan ketinggalan.</p>
    </div>
    <div class="aksi">
      <button class="tombol" data-aksi="tutup">Selesai</button>
      <button class="tombol tipis" data-aksi="cetak">Cetak struk</button>
    </div>`;
  if (!el("dialog").open) el("dialog").showModal();
}

// ---------- Laporan ----------
function tampilLaporan() {
  const lap = kafe.laporan;
  if (lap.kosong) {
    el("isi-laporan").innerHTML = `<div class="kosong">${wajah("bjarni")}<div>
      <p>Belum ada penjualan. Laporan terisi sendiri setelah ada meja yang membayar.</p><a class="tombol" href="#pesan">Buat pesanan</a></div></div>`;
    return;
  }
  const kategori = lap.perKategori();
  const banyak = lap.daftarTransaksi.length;
  el("isi-laporan").innerHTML = `
    <p class="ringkas">Kedai menjual <b>${rupiah(lap.hitungPenjualan())}</b> dari <b>${banyak} transaksi</b>.
      Pajak yang terkumpul ${rupiah(lap.hitungPajak())}.</p>
    <div class="dua">
      <section><h2>Penjualan per kategori</h2><div class="batang">${kategori.map(([nama, n]) =>
        `<span>${aman(nama)}</span><span class="${aman(nama)}"><i style="width:${n / kategori[0][1] * 100}%"></i></span><b>${rupiah(n)}</b>`).join("")}</div></section>
      <section><h2>Menu terlaris</h2><table>${lap.terlaris().map(([nama, n]) =>
        `<tr><td>${aman(nama)}</td><td class="angka">${n} terjual</td></tr>`).join("")}</table></section>
    </div>
    <h2>Riwayat transaksi</h2>
    <div class="gulir"><table>
      <tr><th>Nomor</th><th>Waktu</th><th>Meja</th><th>Pesanan</th><th class="angka">Total</th></tr>
      ${lap.daftarTransaksi.map((t, i) => `<tr><td><button class="tautan" data-struk="${i}">${aman(t.nomor)}</button></td>
        <td>${tanggal(t.waktu)}</td><td>${t.meja}</td><td>${t.baris.map(b => `${b.jumlah} ${aman(b.nama)}`).join(", ")}</td>
        <td class="angka">${rupiah(t.total)}</td></tr>`).reverse().join("")}
    </table></div>`;
}

async function bukaFile(file) {
  try {
    kafe.pakaiData(await kafe.penyimpanan.bacaFile(file));
    segarkan();
    tampilLaporan();
    kataRuna("Data berhasil dibuka. Petanya cocok!");
  } catch { kataRuna("File ini tidak bisa dibaca. Pilih file dari tombol Simpan data .json."); }
}

// ---------- Halaman Belajar OOP (langkah interaktifnya ada di belajar.js) ----------
function tampilOOP() {
  const rumus = { Makanan: "harga dasar + porsi + level pedas", Minuman: "harga dasar + ukuran + es", Paket: "jumlah harga isi - diskon" };
  el("silsilah").innerHTML = `<div class="induk"><h3>Menu</h3><code>abstract, hitungHarga() belum diisi</code></div><div class="cabang"></div>` +
    Object.entries(BAGIAN).map(([kelas, b]) => `<div class="anak ${kelas}">${wajah(b.kru)}<h3>${kelas}</h3><code>hitungHarga()</code><p>${rumus[kelas]}</p></div>`).join("");

  mulaiBelajar();

  el("daftar-konsep").innerHTML = [
    ["Class dan object", "Class itu cetakan, object itu hasil cetakannya. Iga Bakar Berserker adalah object dari class Makanan.", `new Makanan("iga", "Iga Bakar Berserker", ...)`],
    ["Encapsulation", "Harga dasar dibuat private. Bisa dibaca lewat getter, tapi tidak bisa diganti dari luar.", "#hargaDasar"],
    ["Inheritance", "Makanan, Minuman, dan Paket mewarisi nama, deskripsi, dan harga dasar dari Menu.", "class Makanan extends Menu"],
    ["Polymorphism", "Nama method-nya sama, cara hitungnya beda di tiap class turunan.", "menu.hitungHarga(opsi)"],
    ["Abstract class", "Menu cuma kerangka. Kalau dibuat langsung, program menolaknya.", "if (new.target === Menu) throw ..."],
    ["Constructor", "Berjalan otomatis saat object dibuat. Class turunan memanggil constructor induk lewat super().", "super(id, nama, deskripsi, hargaDasar)"],
    ["Destructor", "JavaScript tidak punya ~Pesanan() seperti C++ karena memorinya dibersihkan otomatis. Gantinya method untuk mengosongkan data. Destructor aslinya ada di file cpp/kedai.cpp.", "pesanan.kosongkan()"],
    ["Vector of object", "Daftar pesanan adalah array berisi object, sama fungsinya dengan vector di C++.", "this.#daftarItem.push(baru)"],
    ["File handling", "Data tersimpan otomatis, dan bisa disimpan ke file lalu dibuka lagi lewat halaman Laporan.", "class Penyimpanan"]
  ].map(([nama, arti, kode]) => `<dt>${nama}</dt><dd>${arti}<br><code>${aman(kode)}</code></dd>`).join("");
}

// ---------- Semua klik ditangani di sini ----------
const AKSI = {
  "tambah": tombol => {
    const panel = tombol.closest("[data-menu]");
    const menu = kafe.cariMenu(panel.dataset.menu);
    const opsi = bacaOpsi(panel);
    mejaAktif.pesanan.tambah(menu, opsi);
    segarkan();
    terbangKeBill(panel.querySelector(".panel-gambar svg"));
    celetuk(BAGIAN[menu.kategori].kru, BAGIAN[menu.kategori].nama, menu.komentar(opsi)); // polymorphism lagi
  },
  "buka-bayar": bukaBayar,
  "tutup": () => el("dialog").close(),
  "cetak": () => window.print(),
  "unduh-laporan": () => kafe.penyimpanan.unduh("laporan-kedai.txt", kafe.laporan.keTeks()),
  "ekspor": () => kafe.penyimpanan.unduh("data-kedai.json", JSON.stringify(kafe, null, 2)),
  "impor": () => el("file-data").click()
};

document.addEventListener("click", e => {
  const kru = e.target.closest(".kru");
  if (kru) return sapaKru(kru.dataset.kru);
  const tombol = e.target.closest("button");
  if (!tombol) return;
  const d = tombol.dataset;
  if (d.aksi) AKSI[d.aksi](tombol);
  else if (d.meja) {
    mejaAktif = kafe.daftarMeja[d.meja - 1];
    segarkan();
    sapaMeja();
    document.querySelector(`[data-meja="${d.meja}"]`).focus({ preventScroll: true });
  }
  else if (d.kategori) { saringan.kategori = d.kategori; tampilMenu(); }
  else if (d.ubah) { mejaAktif.pesanan.ubahJumlah(tombol.closest("li").dataset.kunci, Number(d.ubah)); segarkan(); }
  else if (d.uang) { el("uang").value = d.uang; cekUang(); }
  else if (d.struk) tampilStruk(kafe.laporan.daftarTransaksi[d.struk]);
});

// Kru juga bisa disapa lewat keyboard
document.addEventListener("keydown", e => {
  const kru = e.target.closest?.(".kru");
  if (kru && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); sapaKru(kru.dataset.kru); }
});

// Mata kru melirik ke arah kursor
document.addEventListener("pointermove", e => {
  const kotak = el("kapal").getBoundingClientRect();
  const batas = n => Math.max(-1, Math.min(1, n)).toFixed(2);
  el("kapal").style.setProperty("--mx", batas((e.clientX - kotak.left - kotak.width / 2) / 400));
  el("kapal").style.setProperty("--my", batas((e.clientY - kotak.top - kotak.height * 0.6) / 300));
});

// Harga dan gambar langsung berubah saat pilihannya diganti
document.addEventListener("change", e => {
  if (e.target.dataset.opsi) {
    const panel = e.target.closest("[data-menu]");
    const menu = kafe.cariMenu(panel.dataset.menu);
    const opsi = bacaOpsi(panel);
    panel.querySelector("[data-harga]").textContent = rupiah(menu.hitungHarga(opsi));
    panel.querySelector(".panel-gambar").innerHTML = gambarMenu(menu, opsi);
    membal(panel.querySelector(".panel-gambar svg"));
    membal(panel.querySelector("[data-harga]"));
  }
  if (e.target.id === "file-data" && e.target.files[0]) { bukaFile(e.target.files[0]); e.target.value = ""; }
});

document.addEventListener("input", e => {
  if (e.target.id === "cari") { saringan.kata = e.target.value; tampilMenu(); }
  if (e.target.id === "uang") cekUang();
});

document.addEventListener("submit", e => { e.preventDefault(); prosesBayar(); });

// ---------- Pindah halaman lewat #pesan, #laporan, #oop ----------
function pindahHalaman() {
  if (location.hash === "#bill") return;
  const nama = ["laporan", "oop"].find(n => location.hash === "#" + n) ?? "pesan";
  for (const n of ["pesan", "laporan", "oop"]) {
    el("hal-" + n).hidden = n !== nama;
    document.querySelector(`nav a[href="#${n}"]`).toggleAttribute("aria-current", n === nama);
  }
  if (nama === "laporan") tampilLaporan();
  window.scrollTo({ top: 0, behavior: "instant" });
}
window.addEventListener("hashchange", pindahHalaman);

// ---------- Mulai ----------
el("langit").innerHTML = LANGIT;
el("kapal").innerHTML = KAPAL;
tampilMenu();
tampilOOP();
segarkan();
sapaMeja(true);
pindahHalaman();
