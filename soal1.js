// Database transaksi dan stok awal
const stokBarang = {
  A001: 100,
  B002: 50,
  C003: 200,
};

const transaksi = [
  {
    id: "A001",
    jumlah: 20,
    harga: 5000,
    tanggal: "2025-08-01",
    tipe: "penjualan",
  },
  {
    id: "B002",
    jumlah: 10,
    harga: 8000,
    tanggal: "2025-08-03",
    tipe: "pembelian",
  },
  {
    id: "C003",
    jumlah: 50,
    harga: 3000,
    tanggal: "2025-08-02",
    tipe: "penjualan",
  },
  {
    id: "A001",
    jumlah: 30,
    harga: 5000,
    tanggal: "2025-08-04",
    tipe: "pembelian",
  },
];

// Fungsi catatan transaksi
function hitungTotalTransaksi(transaksi, startDate, endDate) {
  let total = 0;
  for (let i = 0; i < transaksi.length; i++) {
    const tgl = new Date(transaksi[i].tanggal);
    if (tgl >= new Date(startDate) && tgl <= new Date(endDate)) {
      total += transaksi[i].jumlah * transaksi[i].harga;
    }
  }
  return total;
}

// Fungsi cekStok
function cekStok(stokBarang, transaksi) {
  const stokSementara = { ...stokBarang };

  for (let i = 0; i < transaksi.length; i++) {
    const { id, jumlah, tipe } = transaksi[i];
    if (tipe === "penjualan") {
      if (stokSementara[id] === undefined || stokSementara[id] < jumlah) {
        console.log(`Stok tidak cukup untuk ${id}`);
      } else {
        stokSementara[id] -= jumlah;
      }
    } else if (tipe === "pembelian") {
      stokSementara[id] = (stokSementara[id] || 0) + jumlah;
    }
  }
  return stokSementara;
}

// Diagram Kelas
class Barang {
  constructor(id, nama, stokAwal) {
    this.id = id;
    this.nama = nama;
    this.stok = stokAwal;
  }
}

class Transaksi {
  constructor(idBarang, jumlah, harga, tanggal, tipe) {
    this.idBarang = idBarang;
    this.jumlah = jumlah;
    this.harga = harga;
    this.tanggal = tanggal;
    this.tipe = tipe;
  }
}

// Testing
function testTransaksi(jumlahTransaksi) {
  const dummy = [];
  for (let i = 0; i < jumlahTransaksi; i++) {
    dummy.push({
      id: "A001",
      jumlah: Math.floor(Math.random() * 10) + 1,
      harga: 5000,
      tanggal: "2025-08-01",
      tipe: i % 2 === 0 ? "penjualan" : "pembelian",
    });
  }
  console.time("Hasil Test");
  hitungTotalTransaksi(dummy, "2025-08-01", "2025-08-31");
  cekStok({ A001: 1000 }, dummy);
  console.timeEnd("Hasil Test");
}

// Hasil
console.log(
  "Total transaksi:",
  hitungTotalTransaksi(transaksi, "2025-08-01", "2025-08-31")
);
console.log("Cek stok akhir:", cekStok(stokBarang, transaksi));

console.log(
  "=================================================================="
);
console.log(
  "Testing Perfomra Aplikasi : Jika dijalankan dengan 10.000 transaksi"
);

// Testing Performa
testTransaksi(10000);
