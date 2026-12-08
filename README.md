# Ensiklopedia Sejarah

## Deskripsi
Ensiklopedia Sejarah adalah aplikasi web untuk menampilkan dan mengelola informasi tokoh-tokoh sejarah. Aplikasi ini dibuat menggunakan React sebagai frontend dan NestJS sebagai backend dengan struktur MVC. Ensiklopedia Sejarah merupakan aplikasi berbasis web yang digunakan untuk mengelola data tokoh sejarah dari berbagai negara. Aplikasi ini memiliki fitur CRUD (Create, Read, Update, Delete) sehingga pengguna dapat menambahkan, melihat, mengubah, dan menghapus data tokoh sejarah. Pada pengembangan BAB 10, aplikasi diintegrasikan dengan PostgreSQL sebagai database dan Prisma ORM untuk mengelola proses penyimpanan serta pengambilan data.



## Teknologi
- **Frontend:** React, Vite, JavaScript
- **Backend:** NestJS, TypeScript
- **Validasi:** class-validator dan class-transformer
- **API Testing:** REST Client (VS Code)
- **Database:**  PostgreSQL
- **ORM:**  Prisma ORM
- **API Testing:** REST Client

## Fitur Aplikasi
- Menampilkan daftar tokoh sejarah.
- Menambahkan data tokoh sejarah.
- Mengubah data tokoh sejarah.
- Menghapus data tokoh sejarah.
- Validasi input dan penanganan kesalahan.
- Penanganan error menggunakan HTTP Exception.
- Mengambil data melalui REST API.
- Menyimpan data secara permanen ke PostgreSQL. 

## Struktur Proyek
```text
ensiklopedia-sejarah/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── prisma/
│   │   └── tokoh-sejarah/
│   ├── .env
│   └── package.json
├── docs/
│   └── screenshots/
├── src/
│   ├── components/
│   ├── services/
│   └── App.jsx
├── package.json
└── README.md
```

## API Endpoint

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /tokoh-sejarah | Menampilkan semua tokoh |
| GET | /tokoh-sejarah/:id | Menampilkan detail tokoh |
| POST | /tokoh-sejarah | Menambahkan tokoh |
| PATCH | /tokoh-sejarah/:id | Mengubah tokoh |
| DELETE | /tokoh-sejarah/:id | Menghapus tokoh |

## Pengujian

Pengujian dilakukan untuk memastikan seluruh operasi CRUD berjalan dengan baik melalui REST API dan antarmuka React.

Hasil pengujian:

- GET berhasil menampilkan data tokoh sejarah.

- POST berhasil menambahkan data tokoh.

- PATCH berhasil mengubah data tokoh.

- DELETE berhasil menghapus data tokoh.

- Data tetap tersimpan setelah backend dihentikan dan dijalankan kembali

## Cara Menjalankan Aplikasi

### 1. Backend
```bash
cd backend
npm install
npm run start:dev
```

Backend berjalan di `http://localhost:3000`.

### 2. Frontend
Buka terminal baru dari folder utama proyek:
```bash
npm install
npm run dev
```

Frontend berjalan di alamat yang ditampilkan oleh Vite, biasanya `http://localhost:5173`.

## Penyimpanan Data
Data tokoh sejarah disimpan sementara menggunakan array di dalam service NestJS (in-memory), sehingga data akan kembali ke kondisi awal ketika server dimulai ulang.

## Dokumentasi Pengujian
Screenshot pengujian API dan integrasi frontend dapat dilihat pada folder `docs/screenshots/`.  