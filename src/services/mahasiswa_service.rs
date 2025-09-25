use crate::models::{Mahasiswa, CreateMahasiswaRequest, UpdateMahasiswaRequest};
use crate::repositories::MahasiswaRepository;
use anyhow::Result;

#[derive(Clone)]
pub struct MahasiswaService {
    repository: MahasiswaRepository,
}

impl MahasiswaService {
    pub fn new(repository: MahasiswaRepository) -> Self {
        Self { repository }
    }

    pub async fn create_mahasiswa(&self, request: CreateMahasiswaRequest) -> Result<Mahasiswa> {
        // Validasi NIM unik
        if let Some(_) = self.repository.find_by_nim(&request.nim).await? {
            return Err(anyhow::anyhow!("NIM sudah terdaftar"));
        }

        // Validasi email unik jika ada
        if let Some(email) = &request.email {
            if !email.is_empty() {
                // TODO: Implementasi validasi email unik
            }
        }

        self.repository.create(request).await
    }

    pub async fn get_mahasiswa_by_id(&self, id: &str) -> Result<Option<Mahasiswa>> {
        self.repository.find_by_id(id).await
    }

    pub async fn get_mahasiswa_by_nim(&self, nim: &str) -> Result<Option<Mahasiswa>> {
        self.repository.find_by_nim(nim).await
    }

    pub async fn get_all_mahasiswa(&self, limit: Option<i64>, offset: Option<i64>) -> Result<Vec<Mahasiswa>> {
        self.repository.find_all(limit, offset).await
    }

    pub async fn update_mahasiswa(&self, id: &str, request: UpdateMahasiswaRequest) -> Result<Option<Mahasiswa>> {
        // Validasi mahasiswa exists
        if self.repository.find_by_id(&id).await?.is_none() {
            return Ok(None);
        }

        // Validasi NIM unik jika diupdate
        if let Some(_nim) = &request.nama {
            // TODO: Implementasi validasi NIM unik saat update
        }

        self.repository.update(&id, request).await
    }

    pub async fn delete_mahasiswa(&self, id: &str) -> Result<bool> {
        self.repository.delete(&id).await
    }
}
