# Tubes Frontend

Frontend React untuk Tubes API (AdonisJS)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

Frontend akan berjalan di: http://localhost:5173

## Koneksi ke Backend

Pastikan backend AdonisJS berjalan di: http://localhost:3333

```bash
cd ../Tubes_API
npm run dev
```

## Fitur

- ✅ Register user baru
- ✅ Login user
- ✅ Get all users (dengan authentication)
- ✅ Auto attach JWT token ke setiap request

## Cara Pakai

1. Register user baru
2. Login dengan user tersebut
3. Token akan disimpan di localStorage
4. Klik "Get All Users" untuk test authenticated request
5. Cek console browser untuk melihat response data
