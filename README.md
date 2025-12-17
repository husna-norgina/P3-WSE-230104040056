# 🌐 Praktikum — Web Service Architecture

Praktikum ini membahas **arsitektur Web Service** yang meliputi **Client–Server**, **Service Oriented Architecture (SOA)**, dan **Microservices**. Praktikum dilakukan dengan membangun layanan menggunakan **Node.js (Express)** serta melakukan pengujian komunikasi antar layanan menggunakan **Postman** dan **Browser**.

**Topik:** Web Service Architecture (Client–Server, SOA, Microservices)

---

## 🧑‍🎓 Informasi Mahasiswa

| Informasi          | Data                                                       |
|--------------------|------------------------------------------------------------|
| Mata Kuliah        | Web Service Engineering                                    |
| Dosen Pengampu     | Muhayat, M.IT                                              |
| Praktikum / Proyek | P3 – Web Service Architecture                              |
| Nama Mahasiswa     | Husna Norgina                                              |
| NIM                | 230104040056                                               |
| Kelas              | TI23B                                                      |
| Repo GitHub        | https://github.com/husna-norgina/P3-WSE-230104040056       |
| Tanggal Praktikum  | 06-10-2025                                                 |


---

## 🎯 Tujuan Praktikum

1. Memahami perbedaan arsitektur Client–Server, SOA, dan Microservices.
2. Membangun layanan Web Service sesuai tiap arsitektur.
3. Menguji komunikasi antar komponen menggunakan Postman.
4. Menganalisis kelebihan dan kekurangan tiap arsitektur Web Service.

---

## 🛠 Tools & Environment

### **Tools yang Digunakan**

* Node.js (Express)
* Postman
* Browser
* Visual Studio Code
* GitHub

---

## 🔁 Pengujian & Implementasi Web Service

---

### 🔵 1. Diagram Arsitektur Client–Server

**Hasil:**
![alt text](<1. Diagram Client Server (CS).jpg>)

Menampilkan alur komunikasi langsung antara client dan server dengan pola request–response.

---

### 🔵 2. POST — Tambah Data Mahasiswa (Client–Server)

| Method | Endpoint     | Keterangan                 |
| ------ | ------------ | -------------------------- |
| POST   | `/mahasiswa` | Menambahkan data mahasiswa |

**Hasil:**
![alt text](<2. POST CS Mahasiswa.png>)
Server merespons status `201 Created`.

---

### 🔵 3. GET — Ambil Data Mahasiswa (Client–Server)

| Method | Endpoint     | Keterangan                 |
| ------ | ------------ | -------------------------- |
| GET    | `/mahasiswa` | Menampilkan data mahasiswa |

**Hasil:**
![alt text](<3. GET CS Mahasiswa.png>)
Server merespons status `200 OK`.

---

### 🔵 4. DELETE — Hapus Data Mahasiswa (Client–Server)

| Method | Endpoint           | Keterangan               |
| ------ | ------------------ | ------------------------ |
| DELETE | `/mahasiswa/{nim}` | Menghapus data mahasiswa |

**Hasil:**
![alt text](<4. DEL CS Mahasiswa.png>)
Server merespons status `200 OK`.

---

### 🔵 5. PUT — Update Data Mahasiswa (Client–Server)

| Method | Endpoint           | Keterangan              |
| ------ | ------------------ | ----------------------- |
| PUT    | `/mahasiswa/{nim}` | Mengubah data mahasiswa |

**Hasil:**
![alt text](<5. PUT CS Mahasiswa.png>)
Server merespons status `200 OK`.

---

### 🟢 6. Diagram Arsitektur SOA

**Hasil:**
![alt text](<6. Diagram Service Oriented Architecture (SOA).jpg>)

Menunjukkan pemisahan layanan Authentication dan Data Service.

---

### 🟢 7. POST — Login (Auth Service / SOA)

| Method | Endpoint | Keterangan                    |
| ------ | -------- | ----------------------------- |
| POST   | `/login` | Login & mendapatkan token JWT |

**Hasil:**
![alt text](<7. POST SOA Login.png>)
Server merespons status `200 OK`.

---

### 🟢 8. GET — Akses Data Tanpa Token (SOA)

| Method | Endpoint | Keterangan                |
| ------ | -------- | ------------------------- |
| GET    | `/data`  | Akses tanpa Authorization |

**Hasil:**
![alt text](<8. GET SOA Data No-Auth.png>)
Server merespons status `401 Unauthorized`.

---

### 🟢 9. GET — Akses Data Dengan Token (SOA)

| Method | Endpoint | Keterangan       |
| ------ | -------- | ---------------- |
| GET    | `/data`  | Akses dengan JWT |

**Hasil:**
![alt text](<9. GET SOA Data Auth.png>)
Server merespons status `200 OK`.

---

### 🟢 10. POST — Tambah Data Protected (SOA)

| Method | Endpoint | Keterangan                 |
| ------ | -------- | -------------------------- |
| POST   | `/data`  | Menambah data dengan token |

**Hasil:**
![alt text](<10. POST SOA Data.png>)
Server merespons status `201 Created`.

---

### 🔴 11. Diagram Arsitektur Microservices

**Hasil:**
![alt text](<11. Diagram Microservice (MS).jpg>)

Menampilkan arsitektur API Gateway dan layanan terpisah.

---

### 🔴 12. POST — Login via API Gateway (Microservices)

| Method | Endpoint      | Keterangan            |
| ------ | ------------- | --------------------- |
| POST   | `/auth/login` | Login melalui Gateway |

**Hasil:**
![alt text](<12. POST MS1 Login Gateway.png>)
Server merespons status `200 OK`.

---

### 🔴 13. GET — Verifikasi Token (Microservices)

| Method | Endpoint       | Keterangan           |
| ------ | -------------- | -------------------- |
| GET    | `/auth/verify` | Verifikasi token JWT |

**Hasil:**
![alt text](<13. GET MS2 Auth Verify.png>)
Server merespons status `200 OK`.

---

### 🔴 14. GET — Akses Product Tanpa Token (Microservices)

| Method | Endpoint        | Keterangan        |
| ------ | --------------- | ----------------- |
| GET    | `/api/products` | Akses tanpa token |

**Hasil:**
![alt text](<14. GET MS3 Product No-Auth.png>)
Server merespons status `401 Unauthorized`.

---

### 🔴 15. GET — Akses Product Dengan Token (Microservices)

| Method | Endpoint    | Keterangan         |
| ------ | ----------- | ------------------ |
| GET    | `/products` | Akses dengan token |

**Hasil:**
![alt text](<15. GET MS4 Product.png>)
Server merespons status `200 OK`.

---

### 🔴 16. POST — Tambah Product (Microservices)

| Method | Endpoint        | Keterangan      |
| ------ | --------------- | --------------- |
| POST   | `/api/products` | Menambah produk |

**Hasil:**
![alt text](<16. POST MS5 Product.png>)
Server merespons status `201 Created`.

---

### 🔴 17. POST — Buat Order (Microservices)

| Method | Endpoint      | Keterangan    |
| ------ | ------------- | ------------- |
| POST   | `/api/orders` | Membuat order |

**Hasil:**
![alt text](<17. POST MS6 Order.png>)
Server merespons status `201 Created`.

---

### 🔴 18. GET — Notifikasi User (Microservices)

| Method | Endpoint             | Keterangan         |
| ------ | -------------------- | ------------------ |
| GET    | `/api/notifications` | Melihat notifikasi |

**Hasil:**
![alt text](<18. GET MS7 Notify.png>)
Server merespons status `200 OK`.

---

### 📄 Laporan Praktikum 3

[230104040056_Husna Norgina_P3](<evidence/230104040056_Husna Norgina_P3.pdf>)

---

> Semua hasil uji Postman, diagram arsitektur, dan laporan praktikum 3 disimpan di folder: `./evidence/`

---

## 📊 Analisis Praktikum

* Client–Server mudah diimplementasikan namun kurang scalable.
* SOA meningkatkan keamanan dengan JWT dan pemisahan layanan.
* Microservices menawarkan fleksibilitas dan skalabilitas tinggi.
* API Gateway mempermudah kontrol akses dan orkestrasi layanan.

---

## ✅ Kesimpulan

Berdasarkan praktikum yang dilakukan, dapat disimpulkan bahwa setiap arsitektur Web Service memiliki kelebihan dan kekurangan masing-masing. Pemilihan arsitektur harus disesuaikan dengan skala dan kebutuhan sistem yang akan dikembangkan.

---

## 📌 Catatan

* Semua pengujian dilakukan menggunakan Postman.
* Data bersifat simulasi (in-memory).
* JWT digunakan untuk autentikasi pada SOA dan Microservices.

---

📝 *Disusun oleh Husna Norgina (230104040056) — Praktikum 3 Web Service Engineering*
