// Jadwal Rapat
const jadwalRapat = [
  { id: "R1", tanggal: "2025-08-06T09:00", durasi: 60, departemen: ["HRD"] },
  { id: "R2", tanggal: "2025-08-06T09:30", durasi: 30, departemen: ["IT"] },
  { id: "R3", tanggal: "2025-08-06T10:30", durasi: 60, departemen: ["BE"] },
  { id: "R4", tanggal: "2025-08-06T09:00", durasi: 45, departemen: ["FE"] },
];

// Ubah format jadwal
function parseJadwal(jadwal) {
  return jadwal.map((r) => {
    const mulai = new Date(r.tanggal);
    const selesai = new Date(mulai.getTime() + r.durasi * 60000);
    return { ...r, mulai, selesai };
  });
}

// Cek Rapat
function isOverlap(r1, r2) {
  return r1.mulai < r2.selesai && r2.mulai < r1.selesai;
}

// Cek Jadwal bentrok
function cariBentrok(jadwal) {
  const rapat = parseJadwal(jadwal);
  let konflik = [];

  for (let i = 0; i < rapat.length; i++) {
    for (let j = i + 1; j < rapat.length; j++) {
      if (isOverlap(rapat[i], rapat[j])) {
        konflik.push([rapat[i].id, rapat[j].id]);
      }
    }
  }
  return konflik;
}

// Jadwal Rapat Dibatalkan
function jumlahRapatDibatalkan(jadwal) {
  const rapat = parseJadwal(jadwal).sort((a, b) => a.selesai - b.selesai);
  let count = 0;
  let waktuAkhir = new Date(0);

  for (let i = 0; i < rapat.length; i++) {
    if (rapat[i].mulai >= waktuAkhir) {
      waktuAkhir = rapat[i].selesai;
    } else {
      count++;
    }
  }
  return count;
}

// Hasil
console.log("Jadwal bentrok:", cariBentrok(jadwalRapat));
console.log(
  "Jumlah rapat yang dibatalkan:",
  jumlahRapatDibatalkan(jadwalRapat)
);

/* Analisi Sistem

    Kebutuhan Fungsional:
        "Input jadwal rapat",
        "Validasi bentrok antar jadwal",
        "Menampilkan daftar konflik",
        "Menghitung jumlah rapat yang dibatalkan"

    Kebutuhan Non-Fungsional:
        "Respon cepat meski data besar (>10000 jadwal)",
        "Antarmuka ramah pengguna",
        "Akses multi-user secara bersamaan",
        "Penyimpanan terpusat dan aman"            
*/

/* Diagram Alur 
        1. Ambil semua data jadwal
        2. Ubah ke format waktu mulai & selesai
        3. Urutkan berdasarkan waktu selesai
        4. Lakukan iterasi dan cek tumpang tindih
        5. Validasi & hitung jumlah rapat yang perlu dibatalkan
*/

/* Bukti Induski Matematika 

    Base case (n = 1):
    - Satu rapat == tidak boleh konflik == minimum overlap (0).

    Hipotesis: untuk n rapat yang disortir berdasarkan waktu selesai,
    jumlah minimum konflik didapat jika memilih rapat yang paling awal selesai terlebih dahulu.

    Induksi:
    - Misal berlaku untuk n, maka untuk n+1,
    jika rapat ke-n+1 tidak bentrok dengan yang terakhir dipilih,
    maka tetap optimal.

*/
