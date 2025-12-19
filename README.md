# 🌐 Praktikum 3 — Web Service Architecture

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

![Diagram Client Server](evidence/1.%20Diagram%20Client%20Server%20(CS).jpg)

Menampilkan alur komunikasi langsung antara client dan server dengan pola request–response.

---

### 🔵 2. POST — Tambah Data Mahasiswa (Client–Server)

| Method | Endpoint     | Keterangan                 |
| ------ | ------------ | -------------------------- |
| POST   | `/mahasiswa` | Menambahkan data mahasiswa |

**Hasil:**

![POST CS Mahasiswa](evidence/2.%20POST%20CS%20Mahasiswa.png)

Menambahkan data mahasiswa baru ke server.
Server merespons status `201 Created`.

---

### 🔵 3. GET — Ambil Data Mahasiswa (Client–Server)

| Method | Endpoint     | Keterangan                 |
| ------ | ------------ | -------------------------- |
| GET    | `/mahasiswa` | Menampilkan data mahasiswa |

**Hasil:**

![GET CS Mahasiswa](evidence/3.%20GET%20CS%20Mahasiswa.png)

Menampilkan seluruh data mahasiswa dalam format JSON.
Server merespons status `200 OK`.

---

### 🔵 4. DELETE — Hapus Data Mahasiswa (Client–Server)

| Method | Endpoint           | Keterangan               |
| ------ | ------------------ | ------------------------ |
| DELETE | `/mahasiswa/{nim}` | Menghapus data mahasiswa |

**Hasil:**

![DELETE CS Mahasiswa](evidence/4.%20DEL%20CS%20Mahasiswa.png)

Menghapus data mahasiswa berdasarkan NIM tertentu.
Server merespons status `200 OK`.

---

### 🔵 5. PUT — Update Data Mahasiswa (Client–Server)

| Method | Endpoint           | Keterangan              |
| ------ | ------------------ | ----------------------- |
| PUT    | `/mahasiswa/{nim}` | Mengubah data mahasiswa |

**Hasil:**

![PUT CS Mahasiswa](evidence/5.%20PUT%20CS%20Mahasiswa.png)

Memperbarui data mahasiswa yang sudah tersimpan di server.
Server merespons status `200 OK`.

---

### 🟢 6. Diagram Arsitektur SOA

**Hasil:**

![Diagram SOA](evidence/6.%20Diagram%20Service%20Oriented%20Architecture%20(SOA).jpg)

Menunjukkan pemisahan layanan Authentication dan Data Service.

---

### 🟢 7. POST — Login (Auth Service / SOA)

| Method | Endpoint | Keterangan                    |
| ------ | -------- | ----------------------------- |
| POST   | `/login` | Login & mendapatkan token JWT |

**Hasil:**

![POST SOA Login](evidence/7.%20POST%20SOA%20Login.png)

Melakukan proses login untuk mendapatkan token JWT.
Server merespons status `200 OK`.

---

### 🟢 8. GET — Akses Data Tanpa Token (SOA)

| Method | Endpoint | Keterangan                |
| ------ | -------- | ------------------------- |
| GET    | `/data`  | Akses tanpa Authorization |

**Hasil:**

![GET SOA Data No Auth](evidence/8.%20GET%20SOA%20Data%20No-Auth.png)

Percobaan akses data tanpa menyertakan token.
Server merespons status `401 Unauthorized`.

---

### 🟢 9. GET — Akses Data Dengan Token (SOA)

| Method | Endpoint | Keterangan       |
| ------ | -------- | ---------------- |
| GET    | `/data`  | Akses dengan JWT |

**Hasil:**

![GET SOA Data Auth](evidence/9.%20GET%20SOA%20Data%20Auth.png)

Mengakses data dengan menyertakan token JWT yang valid.
Server merespons status `200 OK`.

---

### 🟢 10. POST — Tambah Data Protected (SOA)

| Method | Endpoint | Keterangan                 |
| ------ | -------- | -------------------------- |
| POST   | `/data`  | Menambah data dengan token |

**Hasil:**

![POST SOA Data](evidence/10.%20POST%20SOA%20Data.png)

Menambahkan data pada layanan yang dilindungi token.
Server merespons status `201 Created`.

---

### 🔴 11. Diagram Arsitektur Microservices

**Hasil:**

![Diagram Microservice](evidence/11.%20Diagram%20Microservice%20(MS).jpg)

Menampilkan arsitektur API Gateway dan layanan terpisah.

---

### 🔴 12. POST — Login via API Gateway (Microservices)

| Method | Endpoint      | Keterangan            |
| ------ | ------------- | --------------------- |
| POST   | `/auth/login` | Login melalui Gateway |

**Hasil:**

![POST MS Login Gateway](evidence/12.%20POST%20MS1%20Login%20Gateway.png)

Proses login dilakukan melalui API Gateway.
Server merespons status `200 OK`.

---

### 🔴 13. GET — Verifikasi Token (Microservices)

| Method | Endpoint       | Keterangan           |
| ------ | -------------- | -------------------- |
| GET    | `/auth/verify` | Verifikasi token JWT |

**Hasil:**

![GET MS Auth Verify](evidence/13.%20GET%20MS2%20Auth%20Verify.png)

Melakukan verifikasi token JWT pengguna.
Server merespons status `200 OK`.

---

### 🔴 14. GET — Akses Product Tanpa Token (Microservices)

| Method | Endpoint        | Keterangan        |
| ------ | --------------- | ----------------- |
| GET    | `/api/products` | Akses tanpa token |

**Hasil:**

![GET MS Product No Auth](evidence/14.%20GET%20MS3%20Product%20No-Auth.png)

Mengakses data produk tanpa autentikasi token.
Server merespons status `401 Unauthorized`.

---

### 🔴 15. GET — Akses Product Dengan Token (Microservices)

| Method | Endpoint    | Keterangan         |
| ------ | ----------- | ------------------ |
| GET    | `/products` | Akses dengan token |

**Hasil:**

![GET MS Product](evidence/15.%20GET%20MS4%20Product.png)

Mengambil data produk menggunakan token yang valid.
Server merespons status `200 OK`.

---

### 🔴 16. POST — Tambah Product (Microservices)

| Method | Endpoint        | Keterangan      |
| ------ | --------------- | --------------- |
| POST   | `/api/products` | Menambah produk |

**Hasil:**

![POST MS Product](evidence/16.%20POST%20MS5%20Product.png)

Menambahkan data produk baru ke sistem.
Server merespons status `201 Created`.

---

### 🔴 17. POST — Buat Order (Microservices)

| Method | Endpoint      | Keterangan    |
| ------ | ------------- | ------------- |
| POST   | `/api/orders` | Membuat order |

**Hasil:**

![POST MS Order](evidence/17.%20POST%20MS6%20Order.png)

Membuat data pesanan baru.
Server merespons status `201 Created`.

---

### 🔴 18. GET — Notifikasi User (Microservices)

| Method | Endpoint             | Keterangan         |
| ------ | -------------------- | ------------------ |
| GET    | `/api/notifications` | Melihat notifikasi |

**Hasil:**

![GET MS Notify](evidence/18.%20GET%20MS7%20Notify.png)

Mengambil data notifikasi pengguna.
Server merespons status `200 OK`.

---

### 📄 Laporan Praktikum 3

[230104040056_Husna Norgina_P3](<evidence/230104040056_Husna Norgina_P3.pdf>)

---

> Semua screenshot hasil uji endpoint dan laporan praktikum disimpan pada folder:  
> 📂 `./evidence/`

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
