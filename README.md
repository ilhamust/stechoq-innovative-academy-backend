# Stechoq Innovative Academy Backend CRUD auth

Backend API CRUD Auth merupakan pembelajaran saya di bootcamp profesional developer yang diadakan oleh Stechoq Academy dan Innovative Academy UGM, dibangun dengan Express.js dan Sequelize ORM.

## 📋 Daftar Isi

- [Fitur Utama](#fitur-utama)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prasyarat](#prasyarat)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Jalankan Project](#jalankan-project)
- [Database](#database)
- [API Endpoints](#api-endpoints)
- [Development](#development)

## ✨ Fitur Utama

- **Authentication & Authorization**: Sistem login/register dengan JWT token
- **Product Management**: CRUD operations untuk produk/kursus
- **Database Migration**: Automatic database schema management dengan Sequelize CLI
- **Security**: Helmet untuk security headers, CORS untuk cross-origin requests
- **Logging**: Request logging dengan Morgan
- **Error Handling**: Centralized error handling middleware

## 🛠 Tech Stack

- **Runtime**: Node.js (v24+)
- **Framework**: Express.js v5
- **Database**: PostgreSQL
- **ORM**: Sequelize v6
- **Authentication**: JWT (jsonwebtoken)
- **Encryption**: bcryptjs
- **Security**: Helmet, CORS
- **Logging**: Morgan
- **Development**: Nodemon

## 📁 Project Structure

```
stechoq-innovative-academy-backend/
├── src/
│   ├── config/              # Konfigurasi database
│   ├── controllers/         # Business logic untuk API endpoints
│   ├── middleware/          # Custom middleware (auth, error handling)
│   ├── models/              # Sequelize models (User, Product, dll)
│   ├── routes/              # Route definitions
│   └── utils/               # Helper functions
├── migrations/              # Database migration files
├── seeders/                 # Database seed files
├── server.js                # Entry point aplikasi
├── .sequelizerc              # Sequelize CLI configuration
├── .gitignore               # Git ignore rules
├── package.json             # Dependencies & scripts
└── README.md                # File ini
```

## 📦 Prasyarat

Sebelum memulai, pastikan sudah terinstall:

- **Node.js** v20 atau lebih tinggi
- **npm** atau **yarn**
- **PostgreSQL** v12 atau lebih tinggi
- **Git**

## 🚀 Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/ilhamust/stechoq-innovative-academy-backend.git
cd stechoq-innovative-academy-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Install Dev Dependencies
```bash
npm install -D nodemon sequelize-cli
```

## ⚙️ Konfigurasi

### File `.env`
Buat file `.env` di root project (contoh):

```
NODE_ENV=development
PORT=3000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=stechoq_academy_dev
DB_USER=postgres
DB_PASSWORD=your_password

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRY=7d
```

**Catatan**: `.env` file tidak disertakan di repository untuk keamanan.

## 🗄️ Database

### Membuat Database

```sql
CREATE DATABASE stechoq_academy_dev;
```

### Menjalankan Migrations

Buat dan setup database schema:

```bash
npm run db:migrate
```

### Menjalankan Seeders (Opsional)

Populate database dengan data awal:

```bash
npm run db:seed
```

### Membuat Migration Baru

```bash
npx sequelize-cli migration:generate --name create-<table-name>-table
```

## ▶️ Jalankan Project

```bash
npm start
```

Server akan berjalan di `http://localhost:3000` (atau port sesuai `.env`).

### Welcome Endpoint
Akses root endpoint untuk melihat informasi API:
```
GET http://localhost:3000/
```

## 📡 API Endpoints

### Authentication Routes
| Method | Endpoint | Deskripsi | Auth Required |
|--------|----------|-----------|--------------|
| POST | `/api/auth/register` | Registrasi user baru | ❌ |
| POST | `/api/auth/login` | Login & dapatkan JWT token | ❌ |
| GET | `/api/auth/me` | Dapatkan profil user (protected) | ✅ |

### Product Routes
| Method | Endpoint | Deskripsi | Auth Required |
|--------|----------|-----------|--------------|
| GET | `/api/products` | Get semua produk | ❌ |
| GET | `/api/products/:id` | Get produk by ID | ❌ |
| POST | `/api/products` | Create produk baru | ✅ |
| PUT | `/api/products/:id` | Update produk | ✅ |
| DELETE | `/api/products/:id` | Delete produk | ✅ |

## 💻 Development

### NPM Scripts

| Script | Deskripsi |
|--------|-----------|
| `npm start` | Start server (production) |
| `npm run db:migrate` | Run pending migrations |
| `npm run db:seed` | Run seed files |

### File Structure Penjelasan

- **`src/config/`**: Konfigurasi database dan environment setup
- **`src/models/`**: Sequelize model definitions untuk setiap tabel
- **`src/controllers/`**: Handler logic untuk setiap route endpoint
- **`src/routes/`**: Route definitions dan middleware bindings
- **`src/middleware/`**: Authentication, error handling, dan custom middleware
- **`src/utils/`**: Helper functions dan utility functions
- **`migrations/`**: Database schema changes dan version control
- **`seeders/`**: Initial atau test data untuk development

### Konvensi Coding

- **ES6 Modules**: Project menggunakan `import/export` syntax
- **Async/Await**: Gunakan async/await untuk async operations
- **Error Handling**: Semua errors harus di-throw dan dihandle oleh errorHandler middleware
- **Model Definitions**: Ikuti Sequelize v6 conventions

## 🔒 Security

- JWT token untuk protected routes
- Password di-hash menggunakan bcryptjs
- Helmet untuk HTTP security headers
- CORS untuk cross-origin requests
- Environment variables untuk sensitive data

## 🤝 Contributing

Untuk berkontribusi:

1. Fork repository
2. Buat branch feature (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

ISC License - lihat package.json untuk detail.

---

**Last Updated**: March 2026 | **Version**: 1.0.0
