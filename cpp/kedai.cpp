// =====================================================================
// Kedai Kapak Tumpul, versi C++ (program menu di terminal)
// Studi Kasus 14: Pemesanan Restoran / Kafe
//
// Hierarki : Menu (abstract) -> Makanan, Minuman, Paket
// Compile  : g++ -std=c++17 kedai.cpp -o kedai
// Jalankan : ./kedai   (di Windows: kedai.exe)
// =====================================================================
#include <cmath>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <limits>
#include <map>
#include <memory>
#include <string>
#include <vector>
using namespace std;

const double PAJAK = 0.10;                  // pajak restoran 10%
const string FILE_TRANSAKSI = "transaksi.txt";

// Ubah 45000 menjadi "Rp45.000"
string rupiah(int n) {
    string s = to_string(n);
    for (int i = (int)s.size() - 3; i > 0; i -= 3) s.insert(i, ".");
    return "Rp" + s;
}

// Minta angka dari min sampai maks. Kalau salah ketik, tanya lagi.
int bacaAngka(const string& tanya, int min, int maks) {
    int n;
    while (true) {
        cout << tanya;
        if (cin >> n && n >= min && n <= maks) return n;
        if (cin.eof()) return min;          // input habis
        cin.clear();
        cin.ignore(numeric_limits<streamsize>::max(), '\n');
        cout << "Isi angka " << min << " sampai " << maks << ".\n";
    }
}

// ---------------------------------------------------------------------
// 1. MENU : abstract class, karena punya fungsi "= 0" (pure virtual)
// ---------------------------------------------------------------------
class Menu {
private:
    string nama;                            // encapsulation: data disembunyikan
    int hargaDasar;
public:
    Menu(string nama, int hargaDasar) : nama(nama), hargaDasar(hargaDasar) {}
    virtual ~Menu() {}                      // destructor virtual

    string getNama() const { return nama; }
    int getHargaDasar() const { return hargaDasar; }

    virtual string kategori() const = 0;    // wajib diisi class turunan
    virtual int hitungHarga(int opsi1, int opsi2) const = 0;
    virtual void pilihOpsi(int& opsi1, int& opsi2) const { opsi1 = opsi2 = 0; }
    virtual string keterangan(int opsi1, int opsi2) const = 0;
};

// ---------------------------------------------------------------------
// 2. MAKANAN : harga dasar + porsi + level pedas
// ---------------------------------------------------------------------
class Makanan : public Menu {
private:
    bool bisaPedas;
public:
    Makanan(string nama, int harga, bool bisaPedas = true) : Menu(nama, harga), bisaPedas(bisaPedas) {}

    string kategori() const override { return "Makanan"; }
    int hitungHarga(int porsi, int pedas) const override {
        return getHargaDasar() + (porsi == 1 ? 8000 : 0) + (pedas == 2 ? 3000 : 0);
    }
    void pilihOpsi(int& porsi, int& pedas) const override {
        porsi = bacaAngka("Porsi (0 prajurit, 1 raksasa +8rb): ", 0, 1);
        pedas = bisaPedas ? bacaAngka("Pedas (0 tidak, 1 pedas, 2 pedas naga +3rb): ", 0, 2) : 0;
    }
    string keterangan(int porsi, int pedas) const override {
        const string level[] = {"Tidak pedas", "Pedas", "Pedas naga"};
        return string(porsi ? "Porsi raksasa" : "Porsi prajurit") + (bisaPedas ? ", " + level[pedas] : "");
    }
};

// ---------------------------------------------------------------------
// 3. MINUMAN : harga dasar + ukuran + es
// ---------------------------------------------------------------------
class Minuman : public Menu {
private:
    bool selaluDingin;
public:
    Minuman(string nama, int harga, bool selaluDingin = false) : Menu(nama, harga), selaluDingin(selaluDingin) {}

    string kategori() const override { return "Minuman"; }
    int hitungHarga(int ukuran, int suhu) const override {
        return getHargaDasar() + (ukuran == 1 ? 5000 : 0) + (suhu == 1 ? 2000 : 0);
    }
    void pilihOpsi(int& ukuran, int& suhu) const override {
        ukuran = bacaAngka("Ukuran (0 cangkir kayu, 1 tanduk besar +5rb): ", 0, 1);
        suhu = selaluDingin ? 0 : bacaAngka("Suhu (0 hangat, 1 es gletser +2rb): ", 0, 1);
    }
    string keterangan(int ukuran, int suhu) const override {
        return string(ukuran ? "Tanduk besar" : "Cangkir kayu") + (selaluDingin ? "" : suhu ? ", Es gletser" : ", Hangat");
    }
};

// ---------------------------------------------------------------------
// 4. PAKET : jumlah harga semua isi - diskon
// ---------------------------------------------------------------------
class Paket : public Menu {
private:
    vector<shared_ptr<Menu>> isi;
    double diskon;
    static int jumlahkan(const vector<shared_ptr<Menu>>& isi) {
        int total = 0;
        for (const auto& menu : isi) total += menu->hitungHarga(0, 0);
        return total;
    }
public:
    Paket(string nama, vector<shared_ptr<Menu>> isi, double diskon)
        : Menu(nama, jumlahkan(isi)), isi(isi), diskon(diskon) {}

    string kategori() const override { return "Paket"; }
    int hitungHarga(int, int) const override { return (int)round(getHargaDasar() * (1 - diskon)); }
    string keterangan(int, int) const override {
        string teks;
        for (const auto& menu : isi) teks += (teks.empty() ? "" : " + ") + menu->getNama();
        return teks;
    }
};

// ---------------------------------------------------------------------
// 5. PESANAN : vector of object milik satu meja
// ---------------------------------------------------------------------
struct ItemPesanan {
    shared_ptr<Menu> menu;
    int opsi1, opsi2, jumlah;
    // Tidak perlu tahu jenis menunya. Inilah POLYMORPHISM.
    int hitungSubtotal() const { return menu->hitungHarga(opsi1, opsi2) * jumlah; }
};

class Pesanan {
private:
    vector<ItemPesanan> daftarItem;
public:
    ~Pesanan() { daftarItem.clear(); }      // destructor

    bool kosong() const { return daftarItem.empty(); }
    const vector<ItemPesanan>& getDaftarItem() const { return daftarItem; }
    void tambah(const ItemPesanan& item) { daftarItem.push_back(item); }
    void kosongkan() { daftarItem.clear(); }

    int hitungSubtotal() const {
        int total = 0;
        for (const auto& item : daftarItem) total += item.hitungSubtotal();
        return total;
    }
    int hitungPajak() const { return (int)round(hitungSubtotal() * PAJAK); }
    int hitungTotal() const { return hitungSubtotal() + hitungPajak(); }

    void cetakBill(int meja) const {
        cout << "\n--- Bill meja " << meja << " ---\n";
        for (const auto& i : daftarItem)
            cout << i.jumlah << " x " << left << setw(24) << i.menu->getNama() << right << setw(12)
                 << rupiah(i.hitungSubtotal()) << "\n    " << i.menu->keterangan(i.opsi1, i.opsi2) << "\n";
        cout << left << setw(28) << "Subtotal" << right << setw(12) << rupiah(hitungSubtotal()) << "\n"
             << left << setw(28) << "Pajak restoran 10%" << right << setw(12) << rupiah(hitungPajak()) << "\n"
             << left << setw(28) << "Total" << right << setw(12) << rupiah(hitungTotal()) << "\n";
    }
};

// ---------------------------------------------------------------------
// 6. LAPORAN : file handling, simpan ke dan baca dari transaksi.txt
//    Satu baris file: kategori|nama menu|jumlah|subtotal
// ---------------------------------------------------------------------
class Laporan {
public:
    bool simpan(const Pesanan& pesanan) const {
        ofstream file(FILE_TRANSAKSI, ios::app);   // app = tambah di akhir file
        if (!file) return false;
        for (const auto& i : pesanan.getDaftarItem())
            file << i.menu->kategori() << '|' << i.menu->getNama() << '|' << i.jumlah << '|' << i.hitungSubtotal() << '\n';
        return true;
    }

    void tampil() const {
        ifstream file(FILE_TRANSAKSI);
        map<string, int> perKategori, terjual;
        string kategori, nama, jumlah, subtotal;
        int total = 0;
        while (getline(file, kategori, '|') && getline(file, nama, '|') && getline(file, jumlah, '|') && getline(file, subtotal)) {
            try {
                int uang = stoi(subtotal);
                terjual[nama] += stoi(jumlah);
                perKategori[kategori] += uang;
                total += uang;
            } catch (const exception&) { cout << "Satu baris rusak dilewati.\n"; }
        }
        cout << "\n--- Laporan penjualan ---\n";
        if (total == 0) { cout << "Belum ada penjualan.\n"; return; }
        for (const auto& [k, n] : perKategori) cout << left << setw(28) << k << right << setw(12) << rupiah(n) << "\n";
        cout << left << setw(28) << "Total sebelum pajak" << right << setw(12) << rupiah(total) << "\n\nTerjual:\n";
        for (const auto& [n, j] : terjual) cout << left << setw(28) << n << right << setw(12) << j << "\n";
    }
};

// ---------------------------------------------------------------------
// 7. KAFE : class utama yang menyatukan semuanya
// ---------------------------------------------------------------------
class Kafe {
private:
    vector<shared_ptr<Menu>> daftarMenu;    // campuran Makanan, Minuman, Paket
    vector<Pesanan> meja;
    Laporan laporan;
public:
    Kafe() : meja(8) {                      // constructor: 8 meja, isi daftar menu
        auto iga    = make_shared<Makanan>("Iga Bakar Berserker", 45000);
        auto paha   = make_shared<Makanan>("Paha Ayam Jarl", 26000);
        auto sup    = make_shared<Makanan>("Sup Ikan Fjord", 28000);
        auto nasi   = make_shared<Makanan>("Nasi Goreng Perisai", 22000);
        auto roti   = make_shared<Makanan>("Roti Kapak", 16000, false);
        auto gulung = make_shared<Makanan>("Gulungan Kayu Manis", 18000, false);
        auto madu   = make_shared<Minuman>("Madu Valhalla", 14000);
        auto kopi   = make_shared<Minuman>("Kopi Ragnarok", 12000);
        auto coklat = make_shared<Minuman>("Cokelat Beruang", 16000);
        auto aurora = make_shared<Minuman>("Susu Aurora", 17000, true);
        daftarMenu = {iga, paha, sup, nasi, roti, gulung, madu, kopi, coklat, aurora,
            make_shared<Paket>("Paket Gagal Merampok", vector<shared_ptr<Menu>>{roti, kopi}, 0.10),
            make_shared<Paket>("Paket Terjang Badai", vector<shared_ptr<Menu>>{sup, madu}, 0.15),
            make_shared<Paket>("Paket Satu Kapal", vector<shared_ptr<Menu>>{iga, paha, madu, aurora}, 0.20)};
    }

    void tampilMenu() const {
        cout << "\n--- Daftar menu ---\n";
        for (size_t i = 0; i < daftarMenu.size(); i++)
            cout << right << setw(2) << i + 1 << ". " << left << setw(24) << daftarMenu[i]->getNama() << setw(10)
                 << daftarMenu[i]->kategori() << right << setw(10) << rupiah(daftarMenu[i]->hitungHarga(0, 0)) << "\n";
    }

    void pesan() {
        int no = bacaAngka("Nomor meja (1-8): ", 1, 8);
        tampilMenu();
        ItemPesanan item;
        item.menu = daftarMenu[bacaAngka("Pilih menu (1-13): ", 1, 13) - 1];
        item.menu->pilihOpsi(item.opsi1, item.opsi2);
        item.jumlah = bacaAngka("Jumlah (1-50): ", 1, 50);
        meja[no - 1].tambah(item);
        cout << item.menu->getNama() << " masuk ke bill meja " << no << ".\n";
    }

    void bayar() {
        int no = bacaAngka("Nomor meja (1-8): ", 1, 8);
        Pesanan& p = meja[no - 1];
        if (p.kosong()) { cout << "Meja ini belum punya pesanan.\n"; return; }
        p.cetakBill(no);
        int uang = bacaAngka("Uang yang diterima (0 = batal): ", 0, 1000000000);
        if (uang < p.hitungTotal()) { cout << "Belum dibayar. Totalnya " << rupiah(p.hitungTotal()) << ".\n"; return; }
        if (!laporan.simpan(p)) { cout << "File transaksi tidak bisa ditulis. Pesanan belum dihapus.\n"; return; }
        cout << "Kembalian " << rupiah(uang - p.hitungTotal()) << ". Kapaknya jangan ketinggalan.\n";
        p.kosongkan();
    }

    void jalankan() {
        int pilih;
        do {
            cout << "\n=== KEDAI KAPAK TUMPUL ===\n1. Daftar menu\n2. Pesan\n3. Bill dan bayar\n4. Laporan penjualan\n0. Keluar\n";
            pilih = bacaAngka("Pilih: ", 0, 4);
            if (pilih == 1) tampilMenu();
            else if (pilih == 2) pesan();
            else if (pilih == 3) bayar();
            else if (pilih == 4) laporan.tampil();
        } while (pilih != 0);
        cout << "Sampai jumpa di pelayaran berikutnya!\n";
    }
};

int main() {
    Kafe kafe;
    kafe.jalankan();
    return 0;
}
