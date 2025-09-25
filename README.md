# SIAKAD API Testing Frontend

Frontend modern untuk testing API SIAKAD yang dibangun dengan Rust Actix Web. Menggunakan desain web 2025 dengan warna solid yang lembut dan Google Material Icons.

## Fitur

- ✅ Testing endpoint Mahasiswa (CRUD) dengan field yang sesuai API
- ✅ Testing endpoint Mata Kuliah (CRUD)  
- ✅ Health check API dengan status real-time
- ✅ UI modern 2025 dengan solid soft colors
- ✅ Google Material Icons untuk konsistensi visual
- ✅ Error handling yang comprehensive
- ✅ Loading states dan feedback visual
- ✅ Modular component structure
- ✅ Responsive design untuk semua device
- ✅ Backdrop blur dan glassmorphism effects

## Struktur Proyek

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Dashboard
│   ├── mahasiswa/         # Mahasiswa testing page
│   ├── mata-kuliah/       # Mata kuliah testing page
│   └── health/            # Health check page
├── components/
│   ├── layout/            # Layout components
│   │   ├── Header.tsx
│   │   ├── Navigation.tsx
│   │   └── Layout.tsx
│   ├── testing/           # API testing components
│   │   ├── MahasiswaTest.tsx
│   │   ├── MataKuliahTest.tsx
│   │   └── HealthTest.tsx
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Alert.tsx
└── lib/
    └── api/               # API client configuration
        ├── config.ts      # API types and configuration
        ├── client.ts      # API client implementation
        └── index.ts       # Exports
```

## Setup

### Cara Cepat (Windows)
1. Jalankan file `start-dev.bat` di root directory
2. Buka browser di `http://localhost:3000`

### Cara Manual
1. Install dependencies frontend:
```bash
cd actix-fe
npm install
```

2. Pastikan API Rust berjalan di `http://localhost:8080`:
```bash
cd actix-api
cargo run
```

3. Jalankan development server frontend:
```bash
cd actix-fe
npm run dev
```

4. Buka browser di `http://localhost:3000`

## API Endpoints

### Mahasiswa
- `GET /mahasiswa` - Get all mahasiswa
- `GET /mahasiswa/{id}` - Get mahasiswa by ID
- `GET /mahasiswa/nim/{nim}` - Get mahasiswa by NIM
- `POST /mahasiswa` - Create mahasiswa
- `PUT /mahasiswa/{id}` - Update mahasiswa
- `DELETE /mahasiswa/{id}` - Delete mahasiswa

### Mata Kuliah
- `GET /mata-kuliah` - Get all mata kuliah
- `GET /mata-kuliah/{id}` - Get mata kuliah by ID
- `GET /mata-kuliah/kode/{kode}` - Get mata kuliah by kode
- `POST /mata-kuliah` - Create mata kuliah
- `PUT /mata-kuliah/{id}` - Update mata kuliah
- `DELETE /mata-kuliah/{id}` - Delete mata kuliah

### Health
- `GET /health` - API health check

## Teknologi

- **Next.js 15** - React framework dengan App Router
- **TypeScript** - Type safety dan developer experience
- **Tailwind CSS 4** - Modern utility-first CSS framework
- **React 19** - Latest React dengan concurrent features
- **Google Material Icons** - Konsisten icon system
- **Inter Font** - Modern typography

## Desain 2025

- **Solid Soft Colors** - Palet warna lembut tanpa gradasi
- **Glassmorphism** - Backdrop blur dan transparansi
- **Minimalist Layout** - Clean dan fokus pada konten
- **Micro-interactions** - Smooth transitions dan hover effects
- **Accessibility First** - Kontras yang baik dan keyboard navigation

## Konfigurasi

API URL dapat dikonfigurasi melalui environment variable:
- `NEXT_PUBLIC_API_URL` (default: `http://localhost:8080`)

## Catatan

- Semua file dibatasi maksimal 250 baris
- Kode dibuat modular dan reusable
- Error handling yang comprehensive
- UI yang clean dan user-friendly