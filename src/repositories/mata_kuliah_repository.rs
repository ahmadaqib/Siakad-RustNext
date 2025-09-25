use crate::models::{MataKuliah, CreateMataKuliahRequest, UpdateMataKuliahRequest};
use sqlx::{Pool, MySql};
use uuid::Uuid;

#[derive(Clone)]
pub struct MataKuliahRepository {
    pool: Pool<MySql>,
}

impl MataKuliahRepository {
    pub fn new(pool: Pool<MySql>) -> Self {
        Self { pool }
    }

    pub async fn create(&self, request: CreateMataKuliahRequest) -> anyhow::Result<MataKuliah> {
        let id = Uuid::new_v4().to_string();
        let now = chrono::Utc::now();
        
        sqlx::query!(
            r#"
            INSERT INTO matakuliah (id, prodi_id, kode, nama, sks, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            "#,
            &id,
            request.prodi_id,
            request.kode,
            request.nama,
            request.sks,
            now,
            now
        )
        .execute(&self.pool)
        .await?;

        // Fetch the created record
        let mata_kuliah = sqlx::query_as!(
            MataKuliah,
            "SELECT id, prodi_id, kode, nama, sks, created_at, updated_at FROM matakuliah WHERE id = ?",
            &id
        )
        .fetch_one(&self.pool)
        .await?;

        Ok(mata_kuliah)
    }

    pub async fn find_by_id(&self, id: &str) -> anyhow::Result<Option<MataKuliah>> {
        let mata_kuliah = sqlx::query_as!(
            MataKuliah,
            "SELECT id, prodi_id, kode, nama, sks, created_at, updated_at FROM matakuliah WHERE id = ?",
            &id
        )
        .fetch_optional(&self.pool)
        .await?;

        Ok(mata_kuliah)
    }

    pub async fn find_by_kode(&self, kode: &str) -> anyhow::Result<Option<MataKuliah>> {
        let mata_kuliah = sqlx::query_as!(
            MataKuliah,
            "SELECT id, prodi_id, kode, nama, sks, created_at, updated_at FROM matakuliah WHERE kode = ?",
            kode
        )
        .fetch_optional(&self.pool)
        .await?;

        Ok(mata_kuliah)
    }

    pub async fn find_all(&self, limit: Option<i64>, offset: Option<i64>) -> anyhow::Result<Vec<MataKuliah>> {
        let limit = limit.unwrap_or(100);
        let offset = offset.unwrap_or(0);

        let mata_kuliah = sqlx::query_as!(
            MataKuliah,
            "SELECT id, prodi_id, kode, nama, sks, created_at, updated_at FROM matakuliah ORDER BY created_at DESC LIMIT ? OFFSET ?",
            limit,
            offset
        )
        .fetch_all(&self.pool)
        .await?;

        Ok(mata_kuliah)
    }

    pub async fn update(&self, id: &str, request: UpdateMataKuliahRequest) -> anyhow::Result<Option<MataKuliah>> {
        let now = chrono::Utc::now();
        
        sqlx::query!(
            r#"
            UPDATE matakuliah 
            SET kode = COALESCE(?, kode),
                nama = COALESCE(?, nama),
                sks = COALESCE(?, sks),
                updated_at = ?
            WHERE id = ?
            "#,
            request.kode,
            request.nama,
            request.sks,
            now,
            id
        )
        .execute(&self.pool)
        .await?;

        // Fetch the updated record
        let mata_kuliah = sqlx::query_as!(
            MataKuliah,
            "SELECT id, prodi_id, kode, nama, sks, created_at, updated_at FROM matakuliah WHERE id = ?",
            &id
        )
        .fetch_optional(&self.pool)
        .await?;

        Ok(mata_kuliah)
    }

    pub async fn delete(&self, id: &str) -> anyhow::Result<bool> {
        let result = sqlx::query!("DELETE FROM matakuliah WHERE id = ?", id)
            .execute(&self.pool)
            .await?;

        Ok(result.rows_affected() > 0)
    }
}
