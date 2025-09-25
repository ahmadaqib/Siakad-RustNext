use serde::{Deserialize, Serialize};
use sqlx::FromRow;

#[derive(Debug, Serialize, Deserialize, Clone, FromRow)]
pub struct Mahasiswa {
    pub id: String,
    pub nim: String,
    pub nama: String,
    pub angkatan: i32,
    pub prodi_id: Option<String>,
    pub email: Option<String>,
    pub telepon: Option<String>,
    pub created_at: Option<chrono::DateTime<chrono::Utc>>,
    pub updated_at: Option<chrono::DateTime<chrono::Utc>>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CreateMahasiswaRequest {
    pub nim: String,
    pub nama: String,
    pub angkatan: i32,
    pub prodi_id: Option<String>,
    pub email: Option<String>,
    pub telepon: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct UpdateMahasiswaRequest {
    pub nama: Option<String>,
    pub angkatan: Option<i32>,
    pub prodi_id: Option<String>,
    pub email: Option<String>,
    pub telepon: Option<String>,
}
