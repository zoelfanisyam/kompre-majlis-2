// Struktur data siswa
const siswa = [
  { id: "S1", nama: "Hisyam", nilai: 65 },
  { id: "S2", nama: "Faikar", nilai: 75 },
  { id: "S3", nama: "Lutfi", nilai: 90 },
  { id: "S4", nama: "Kafka", nilai: 55 },
  { id: "S5", nama: "Yandi", nilai: 70 },
];

// Fungsi kelulusan
function tentukanKelulusan(siswaList, batas = 70) {
  return siswaList.map((s) => ({ ...s, lulus: s.nilai >= batas }));
}

// Fungsi rata-rata
function hitungRataRata(siswaList) {
  let total = 0;
  for (let i = 0; i < siswaList.length; i++) {
    total += siswaList[i].nilai;
  }
  return total / siswaList.length;
}

// Fungsi remedial
function siswaRemedial(siswaList) {
  const rata = hitungRataRata(siswaList);
  return siswaList.filter((s) => s.nilai < 70 && s.nilai < rata);
}

// Fungsi pengurutan (Buble Sort)
function urutkanSiswa(siswaList) {
  const sorted = [...siswaList];
  for (let i = 0; i < sorted.length - 1; i++) {
    for (let j = 0; j < sorted.length - i - 1; j++) {
      if (sorted[j].nilai > sorted[j + 1].nilai) {
        [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
      }
    }
  }
  return sorted;
}

// Diagram kelas
class Siswa {
  constructor(id, nama, nilai) {
    this.id = id;
    this.nama = nama;
    this.nilai = nilai;
    this.lulus = nilai >= 70;
  }
}

// Hasil
const siswaDenganStatus = tentukanKelulusan(siswa);
const rataRata = hitungRataRata(siswa);
const remedial = siswaRemedial(siswa);
const diurutkan = urutkanSiswa(siswa);

console.log("Siswa dengan status:", siswaDenganStatus);
console.log("Rata-rata nilai:", rataRata);
console.log("Siswa remedial:", remedial);
console.log("Data diurutkan berdasarkan nilai:", diurutkan);

/* Toere Graf
  - Himpunan siswa H terdiri dari semua siswa dengan nilai > rata-rata kelas.
  - Untuk setiap pasang siswa di H, kita dapat membentuk edge jika selisih nilai < threshold tertentu.
  - Karena setiap siswa di H memiliki nilai > rata-rata, maka graf dapat dibuat terhubung jika kita menghubungkan berdasarkan kedekatan nilai.
  - Maka graf ini membentuk graf terhubung sederhana.
*/

/* Rencana Pengujuan
  - Unit test: hitungRataRata, tentukanKelulusan, siswaRemedial, urutkanSiswa.
  - Test data besar: generate 10.000 data siswa dengan nilai acak.
  - Cek performa sorting dan rata-rata.
*/
