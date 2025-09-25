use crate::models::{Mahasiswa, CreateMahasiswaRequest, UpdateMahasiswaRequest};
use sqlx::{Pool, MySql};
use uuid::Uuid;

#[derive(Clone)]
pub struct MahasiswaRepository {
    pool: Pool<MySql>,
}

impl MahasiswaRepository {
    pub fn new(pool: Pool<MySql>) -> Self {
        Self { pool }
    }

    pub async fn create(&self, request: CreateMahasiswaRequest) -> anyhow::Result<Mahasiswa> {
        let id = Uuid::new_v4().to_string();
        let now = chrono::Utc::now();
        
        sqlx::query!(
            r#"
            INSERT INTO mahasiswa (id, nim, nama, angkatan, prodi_id, email, telepon, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            "#,
            &id,
            request.nim,
            request.nama,
            request.angkatan,
            request.prodi_id,
            request.email,
            request.telepon,
            now,
            now
        )
        .execute(&self.pool)
        .await?;

        // Fetch the created record
        let mahasiswa = sqlx::query_as!(
            Mahasiswa,
            "SELECT id, nim, nama, angkatan, prodi_id, email, telepon, created_at, updated_at FROM mahasiswa WHERE id = ?",
            &id
        )
        .fetch_one(&self.pool)
        .await?;

        Ok(mahasiswa)
    }

    pub async fn find_by_id(&self, id: &str) -> anyhow::Result<Option<Mahasiswa>> {
        let mahasiswa = sqlx::query_as!(
            Mahasiswa,
            "SELECT id, nim, nama, angkatan, prodi_id, email, telepon, created_at, updated_at FROM mahasiswa WHERE id = ?",
            &id
        )
        .fetch_optional(&self.pool)
        .await?;

        Ok(mahasiswa)
    }

    pub async fn find_by_nim(&self, nim: &str) -> anyhow::Result<Option<Mahasiswa>> {
        let mahasiswa = sqlx::query_as!(
            Mahasiswa,
            "SELECT id, nim, nama, angkatan, prodi_id, email, telepon, created_at, updated_at FROM mahasiswa WHERE nim = ?",
            nim
        )
        .fetch_optional(&self.pool)
        .await?;

        Ok(mahasiswa)
    }

    pub async fn find_all(&self, limit: Option<i64>, offset: Option<i64>) -> anyhow::Result<Vec<Mahasiswa>> {
        let limit = limit.unwrap_or(100);
        let offset = offset.unwrap_or(0);

        let mahasiswa = sqlx::query_as!(
            Mahasiswa,
            "SELECT id, nim, nama, angkatan, prodi_id, email, telepon, created_at, updated_at FROM mahasiswa ORDER BY created_at DESC LIMIT ? OFFSET ?",
            limit,
            offset
        )
        .fetch_all(&self.pool)
        .await?;

        Ok(mahasiswa)
    }

    pub async fn update(&self, id: &str, request: UpdateMahasiswaRequest) -> anyhow::Result<Option<Mahasiswa>> {
        let now = chrono::Utc::now();
        
        sqlx::query!(
            r#"
            UPDATE mahasiswa 
            SET nama = COALESCE(?, nama),
                angkatan = COALESCE(?, angkatan),
                prodi_id = COALESCE(?, prodi_id),
                email = COALESCE(?, email),
                telepon = COALESCE(?, telepon),
                updated_at = ?
            WHERE id = ?
            "#,
            request.nama,
            request.angkatan,
            request.prodi_id,
            request.email,
            request.telepon,
            now,
            id
        )
        .execute(&self.pool)
        .await?;

        // Fetch the updated record
        let mahasiswa = sqlx::query_as!(
            Mahasiswa,
            "SELECT id, nim, nama, angkatan, prodi_id, email, telepon, created_at, updated_at FROM mahasiswa WHERE id = ?",
            &id
        )
        .fetch_optional(&self.pool)
        .await?;

        Ok(mahasiswa)
    }

    pub async fn delete(&self, id: &str) -> anyhow::Result<bool> {
        let result = sqlx::query!("DELETE FROM mahasiswa WHERE id = ?", id)
            .execute(&self.pool)
            .await?;

        Ok(result.rows_affected() > 0)
    }
}
