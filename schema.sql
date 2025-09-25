CREATE TABLE fakultas (
    id CHAR(36) PRIMARY KEY,
    kode VARCHAR(50) UNIQUE NOT NULL,
    nama VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE prodi (
    id CHAR(36) PRIMARY KEY,
    fakultas_id CHAR(36) NOT NULL,
    kode VARCHAR(50) UNIQUE NOT NULL,
    nama VARCHAR(255) NOT NULL,
    jenjang ENUM('D3','S1','S2','S3') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (fakultas_id) REFERENCES fakultas(id) ON DELETE RESTRICT
);

CREATE TABLE dosen (
    id CHAR(36) PRIMARY KEY,
    nidn VARCHAR(20) UNIQUE NOT NULL,
    nama VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    telepon VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE mahasiswa (
    id CHAR(36) PRIMARY KEY,
    nim VARCHAR(20) UNIQUE NOT NULL,
    nama VARCHAR(255) NOT NULL,
    angkatan INT NOT NULL,
    prodi_id CHAR(36),
    email VARCHAR(255) UNIQUE,
    telepon VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (prodi_id) REFERENCES prodi(id) ON DELETE RESTRICT
);

CREATE TABLE kelas (
    id CHAR(36) PRIMARY KEY,
    prodi_id CHAR(36) NOT NULL,
    nama VARCHAR(255) NOT NULL,
    angkatan INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (prodi_id) REFERENCES prodi(id) ON DELETE RESTRICT
);

CREATE TABLE matakuliah (
    id CHAR(36) PRIMARY KEY,
    prodi_id CHAR(36),
    kode VARCHAR(50) NOT NULL,
    nama VARCHAR(255) NOT NULL,
    sks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (prodi_id) REFERENCES prodi(id) ON DELETE RESTRICT,
    UNIQUE KEY unique_prodi_kode (prodi_id, kode)
);

CREATE TABLE kurikulum (
    id CHAR(36) PRIMARY KEY,
    prodi_id CHAR(36) NOT NULL,
    tahun INT NOT NULL,
    nama VARCHAR(255) NOT NULL,
    aktif BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (prodi_id) REFERENCES prodi(id) ON DELETE RESTRICT,
    UNIQUE KEY unique_prodi_tahun (prodi_id, tahun)
);

CREATE TABLE kurikulum_matakuliah (
    kurikulum_id CHAR(36) NOT NULL,
    matakuliah_id CHAR(36) NOT NULL,
    semester INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (kurikulum_id, matakuliah_id),
    FOREIGN KEY (kurikulum_id) REFERENCES kurikulum(id) ON DELETE CASCADE,
    FOREIGN KEY (matakuliah_id) REFERENCES matakuliah(id) ON DELETE CASCADE
);

CREATE TABLE ruang (
    id CHAR(36) PRIMARY KEY,
    kode VARCHAR(50) UNIQUE NOT NULL,
    nama VARCHAR(255) NOT NULL,
    kapasitas INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE periode (
    id CHAR(36) PRIMARY KEY,
    tahun INT NOT NULL,
    semester ENUM('1','2','3') NOT NULL, -- 3 = pendek
    mulai DATE NOT NULL,
    selesai DATE NOT NULL,
    aktif BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_tahun_semester (tahun, semester)
);

CREATE TABLE jadwal (
    id CHAR(36) PRIMARY KEY,
    periode_id CHAR(36) NOT NULL,
    matakuliah_id CHAR(36) NOT NULL,
    dosen_id CHAR(36) NOT NULL,
    ruang_id CHAR(36) NOT NULL,
    hari ENUM('1','2','3','4','5','6','7') NOT NULL,
    jam_mulai TIME NOT NULL,
    jam_selesai TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (periode_id) REFERENCES periode(id) ON DELETE RESTRICT,
    FOREIGN KEY (matakuliah_id) REFERENCES matakuliah(id) ON DELETE RESTRICT,
    FOREIGN KEY (dosen_id) REFERENCES dosen(id) ON DELETE RESTRICT,
    FOREIGN KEY (ruang_id) REFERENCES ruang(id) ON DELETE RESTRICT
);

CREATE TABLE kelas_kuliah (
    id CHAR(36) PRIMARY KEY,
    jadwal_id CHAR(36) NOT NULL,
    nama VARCHAR(255) NOT NULL,
    kapasitas INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (jadwal_id) REFERENCES jadwal(id) ON DELETE CASCADE
);

CREATE TABLE kontrak_kuliah (
    id CHAR(36) PRIMARY KEY,
    mahasiswa_id CHAR(36) NOT NULL,
    jadwal_id CHAR(36) NOT NULL,
    tanggal DATE NOT NULL DEFAULT (CURRENT_DATE),
    status ENUM('AKTIF','BATAL') NOT NULL DEFAULT 'AKTIF',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id) ON DELETE CASCADE,
    FOREIGN KEY (jadwal_id) REFERENCES jadwal(id) ON DELETE CASCADE,
    UNIQUE KEY unique_mahasiswa_jadwal (mahasiswa_id, jadwal_id)
);

CREATE TABLE presensi (
    id CHAR(36) PRIMARY KEY,
    kontrak_id CHAR(36) NOT NULL,
    pertemuan_ke INT NOT NULL,
    status ENUM('H','I','S','A') NOT NULL,
    waktu TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (kontrak_id) REFERENCES kontrak_kuliah(id) ON DELETE CASCADE,
    UNIQUE KEY unique_kontrak_pertemuan (kontrak_id, pertemuan_ke)
);

CREATE TABLE penilaian (
    id CHAR(36) PRIMARY KEY,
    kontrak_id CHAR(36) NOT NULL,
    komponen VARCHAR(50) NOT NULL, -- UTS/UAS/Tugas/Quiz
    bobot DECIMAL(5,2) NOT NULL,
    nilai DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (kontrak_id) REFERENCES kontrak_kuliah(id) ON DELETE CASCADE,
    UNIQUE KEY unique_kontrak_komponen (kontrak_id, komponen)
);

CREATE TABLE transkrip (
    id CHAR(36) PRIMARY KEY,
    mahasiswa_id CHAR(36) NOT NULL,
    matakuliah_id CHAR(36) NOT NULL,
    nilai_huruf VARCHAR(2),
    mutu DECIMAL(4,2),
    sks INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id) ON DELETE CASCADE,
    FOREIGN KEY (matakuliah_id) REFERENCES matakuliah(id) ON DELETE RESTRICT,
    UNIQUE KEY unique_mahasiswa_matakuliah (mahasiswa_id, matakuliah_id)
);

CREATE TABLE pengguna (
    id CHAR(36) PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    peran ENUM('ADMIN','DOSEN','MAHASISWA') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE reset_token (
    token VARCHAR(255) PRIMARY KEY,
    pengguna_id CHAR(36) NOT NULL,
    kedaluwarsa TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE
);

-- Indexes penting
CREATE INDEX idx_mahasiswa_prodi ON mahasiswa(prodi_id);
CREATE INDEX idx_matakuliah_prodi ON matakuliah(prodi_id);
CREATE INDEX idx_jadwal_periode ON jadwal(periode_id);
CREATE INDEX idx_kontrak_mhs ON kontrak_kuliah(mahasiswa_id);
CREATE INDEX idx_presensi_kontrak ON presensi(kontrak_id);
