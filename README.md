# 🎓 Website OSIS

Website OSIS berbasis **Node.js**, **Express.js**, **SQLite**, **EJS**, dan **Bootstrap 5**.

Website ini digunakan untuk menampilkan informasi OSIS, agenda kegiatan, galeri foto, serta memiliki dashboard admin untuk mengelola dokumentasi kegiatan.

---

# ✨ Fitur

* 🏫 Halaman Beranda OSIS
* 📅 Agenda Kegiatan
* 🖼️ Galeri Dokumentasi
* 🔍 Halaman Detail Foto
* 🔐 Login Admin
* 📤 Upload Foto Kegiatan
* 🗑️ Hapus Foto
* 📊 Dashboard Admin
* 📱 Responsive (HP, Tablet, Laptop)
* 💾 Database SQLite
* 📂 Upload Gambar Otomatis

---

# 🛠 Teknologi

* Node.js
* Express.js
* SQLite3
* EJS
* Bootstrap 5
* Multer
* Express Session
* HTML5
* CSS3
* JavaScript

---

# 📂 Struktur Folder

```text
osis-web/
│
├── public/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── main.js
│   │
│   └── images/
│
├── routes/
│   ├── admin.js
│   └── gallery.js
│
├── uploads/
│
├── views/
│   ├── index.ejs
│   ├── gallery.ejs
│   ├── admin.ejs
│   └── login.ejs
│
├── database.db
├── .env
├── package.json
├── server.js
└── README.md
```

---

# ⚙️ Instalasi

Clone repository:

```bash
git clone https://github.com/username/osis-web.git
```

Masuk ke folder project:

```bash
cd osis-web
```

Install semua package:

```bash
npm install
```

---

# 📦 Jalankan Website

```bash
node server.js
```

atau

```bash
npm start
```

Website berjalan di:

```text
http://localhost:3000
```

---

# 🔑 Konfigurasi `.env`

Buat file `.env` dengan isi:

```env
PORT=3000

DB_NAME=database.db

ADMIN_USERNAME=admin

ADMIN_PASSWORD=admin123

SESSION_SECRET=ganti_dengan_secret_yang_aman
```

---

# 👤 Login Admin

Username:

```text
admin
```

Password:

```text
Sesuai nilai ADMIN_PASSWORD pada file .env
```

---

# 📤 Upload Foto

1. Login sebagai admin.
2. Buka Dashboard Admin.
3. Isi Judul Kegiatan.
4. Isi Deskripsi.
5. Pilih Foto.
6. Klik **Upload**.
7. Foto akan tersimpan di folder **uploads/** dan data kegiatan akan masuk ke database SQLite.

---

# 🗑️ Menghapus Foto

1. Login sebagai admin.
2. Masuk ke Dashboard Admin.
3. Klik tombol **Hapus** pada foto yang diinginkan.
4. Data akan dihapus dari database dan file gambar akan dihapus dari folder **uploads/**.

---

# 🗄️ Database

Tabel yang digunakan:

**photos**

| Kolom       | Tipe    |
| ----------- | ------- |
| id          | INTEGER |
| title       | TEXT    |
| description | TEXT    |
| filename    | TEXT    |
| created_at  | TEXT    |

---

# 🚀 Pengembangan Selanjutnya

Fitur yang dapat ditambahkan:

* Edit Foto
* Edit Judul Kegiatan
* Edit Deskripsi
* Multi Admin
* Manajemen Pengurus OSIS
* Agenda Kegiatan Dinamis
* Pengumuman Sekolah
* Video Dokumentasi
* Statistik Pengunjung
* Backup Database
* Dark Mode
* Pagination
* Pencarian Foto
* Kompresi Gambar Otomatis
* Galeri dengan Lightbox
* Dashboard Statistik

---

# 📄 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran dan dapat dikembangkan lebih lanjut sesuai kebutuhan sekolah.
