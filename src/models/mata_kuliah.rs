use serde::{Deserialize, Serialize};
use sqlx::FromRow;

#[derive(Debug, Serialize, Deserialize, Clone, FromRow)]
pub struct MataKuliah {
    pub id: String,
    pub prodi_id: Option<String>,
    pub kode: String,
    pub nama: String,
    pub sks: i32,
    pub created_at: Option<chrono::DateTime<chrono::Utc>>,
    pub updated_at: Option<chrono::DateTime<chrono::Utc>>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct CreateMataKuliahRequest {
    pub prodi_id: Option<String>,
    pub kode: String,
    pub nama: String,
    pub sks: i32,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct UpdateMataKuliahRequest {
    pub kode: Option<String>,
    pub nama: Option<String>,
    pub sks: Option<i32>,
}
