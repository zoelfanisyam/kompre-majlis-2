# 💻 Soal-Soal Analisis Sistem & Rekayasa Perangkat Lunak

## 🟦 Soal 1: Sistem Manajemen Stok Barang

### 📌 Deskripsi Masalah:

Sebuah sistem manajemen stok barang menyimpan data transaksi pembelian dan penjualan. Setiap transaksi memiliki informasi:

- **ID Barang**
- **Jumlah Barang**
- **Harga per Unit**
- **Tanggal Transaksi**

### 🎯 Tugas:

1. **Hitung total nilai transaksi** dalam periode tertentu (menggunakan algoritma sequential & array).
2. **Periksa kecukupan stok** barang berdasarkan transaksi (gunakan branching).
3. **Evaluasi kelayakan sistem** untuk skenario besar (>10.000 transaksi):
   - ✔ Efisiensi algoritma
   - ✔ Ketahanan sistem
4. **Analisis:**
   - Buat **diagram kelas** untuk struktur `Barang` dan `Transaksi`.
   - Susun **strategi pengujian** performa & keakuratan sistem.

### output

## ![Hasil Soal 1](images/Hasil1.png)

## 🟩 Soal 2: Sistem Penjadwalan Rapat Internal

### 📌 Deskripsi Masalah:

Sebuah sistem manajemen jadwal rapat di perusahaan menyimpan:

- **ID Rapat**
- **Tanggal dan Waktu**
- **Durasi**
- **Departemen yang Terlibat**

### 🎯 Tugas:

1. Buat algoritma untuk **mendeteksi jadwal bentrok** (menggunakan array/list).
2. Gunakan **branching** untuk memvalidasi apakah suatu jadwal **tidak tumpang tindih**.
3. Implementasikan fungsi untuk **menghitung jumlah rapat yang harus dibatalkan** agar tidak tumpang tindih.
4. Buktikan dengan **induksi matematika** bahwa konflik minimum terjadi jika jadwal diurutkan secara kronologis (greedy).
5. Rancang:
   - Diagram alur sistem 📈
   - Analisis kebutuhan:
     - ✅ **Fungsional** (validasi, tampilan konflik, input, output)
     - ✅ **Non-Fungsional** (responsif, efisien, multi-user)

### output

## ![Hasil Soal 2](images/Hasil2.png)

---

## 🟨 Soal 3: Sistem Manajemen Data Siswa

### 📌 Deskripsi Masalah:

Sebuah sekolah ingin membangun aplikasi pengelolaan data siswa yang mencakup:

- **ID Siswa**
- **Nama**
- **Nilai Ujian**
- **Status Lulus (Lulus/Tidak Lulus)**

### 🎯 Tugas:

1. Tentukan kelulusan siswa (`nilai >= 70`) → gunakan **array** dan **branching**.
2. Hitung **rata-rata nilai siswa** (konsep **sequential**).
3. Identifikasi siswa yang:
   - ❌ Tidak lulus
   - 📉 Nilainya di bawah rata-rata
4. Implementasi algoritma **bubble sort** untuk mengurutkan data siswa berdasarkan nilai ujian.
5. **Buktikan dengan teori himpunan & graf**:
   - Siswa dengan nilai > rata-rata membentuk **graf terhubung** berdasarkan hubungan nilai.
6. Rancang:
   - Diagram kelas 📦
   - Rencana pengujian dengan dataset besar (hingga 10.000 siswa).

### output

## ![Hasil Soal 3](images/Hasil3.png)

---

## 📚 Penjelasan Tiap Soal

| Soal | Komponen Algoritma             | Komputasi Matematika                              | Rekayasa Perangkat Lunak                    |
| ---- | ------------------------------ | ------------------------------------------------- | ------------------------------------------- |
| 1    | Array, Looping, Branching      | Operasi logika & aritmatika pada stok dan nilai   | Diagram kelas, strategi pengujian, validasi |
| 2    | Deteksi konflik jadwal, Greedy | Induksi matematis jadwal optimal (interval graph) | Diagram alur, kebutuhan sistem              |
| 3    | Validasi & Sorting siswa       | Rata-rata, Teori Himpunan & Graf Terhubung        | Diagram kelas, stress test sistem           |

---
