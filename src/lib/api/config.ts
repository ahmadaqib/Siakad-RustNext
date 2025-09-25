// Konfigurasi API
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
  TIMEOUT: 10000,
  ENDPOINTS: {
    HEALTH: '/health',
    MAHASISWA: '/mahasiswa',
    MATA_KULIAH: '/mata-kuliah',
  },
} as const;

// Tipe untuk response API
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// Tipe untuk mahasiswa
export interface Mahasiswa {
  id: string;
  nim: string;
  nama: string;
  angkatan: number;
  prodi_id?: string;
  email?: string;
  telepon?: string;
  created_at?: string;
  updated_at?: string;
}

// Tipe untuk mata kuliah
export interface MataKuliah {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  semester: number;
  created_at: string;
  updated_at: string;
}

// Tipe untuk create/update requests
export interface CreateMahasiswaRequest {
  nim: string;
  nama: string;
  angkatan: number;
  prodi_id?: string;
  email?: string;
  telepon?: string;
}

export interface UpdateMahasiswaRequest extends Partial<CreateMahasiswaRequest> {
  id: string;
}

export interface CreateMataKuliahRequest {
  kode: string;
  nama: string;
  sks: number;
  semester: number;
}

export interface UpdateMataKuliahRequest extends Partial<CreateMataKuliahRequest> {
  id: string;
}
