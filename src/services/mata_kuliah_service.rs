use crate::models::{MataKuliah, CreateMataKuliahRequest, UpdateMataKuliahRequest};
use crate::repositories::MataKuliahRepository;
use anyhow::Result;

#[derive(Clone)]
pub struct MataKuliahService {
    repository: MataKuliahRepository,
}

impl MataKuliahService {
    pub fn new(repository: MataKuliahRepository) -> Self {
        Self { repository }
    }

    pub async fn create_mata_kuliah(&self, request: CreateMataKuliahRequest) -> Result<MataKuliah> {
        // Validasi kode unik
        if let Some(_) = self.repository.find_by_kode(&request.kode).await? {
            return Err(anyhow::anyhow!("Kode mata kuliah sudah terdaftar"));
        }

        // Validasi SKS positif
        if request.sks <= 0 {
            return Err(anyhow::anyhow!("SKS harus lebih dari 0"));
        }

        self.repository.create(request).await
    }

    pub async fn get_mata_kuliah_by_id(&self, id: &str) -> Result<Option<MataKuliah>> {
        self.repository.find_by_id(id).await
    }

    pub async fn get_mata_kuliah_by_kode(&self, kode: &str) -> Result<Option<MataKuliah>> {
        self.repository.find_by_kode(kode).await
    }

    pub async fn get_all_mata_kuliah(&self, limit: Option<i64>, offset: Option<i64>) -> Result<Vec<MataKuliah>> {
        self.repository.find_all(limit, offset).await
    }

    pub async fn update_mata_kuliah(&self, id: &str, request: UpdateMataKuliahRequest) -> Result<Option<MataKuliah>> {
        // Validasi mata kuliah exists
        if self.repository.find_by_id(&id).await?.is_none() {
            return Ok(None);
        }

        // Validasi SKS positif jika diupdate
        if let Some(sks) = request.sks {
            if sks <= 0 {
                return Err(anyhow::anyhow!("SKS harus lebih dari 0"));
            }
        }

        // Validasi kode unik jika diupdate
        if let Some(kode) = &request.kode {
            if let Some(existing) = self.repository.find_by_kode(kode).await? {
                if existing.id != id {
                    return Err(anyhow::anyhow!("Kode mata kuliah sudah terdaftar"));
                }
            }
        }

        self.repository.update(&id, request).await
    }

    pub async fn delete_mata_kuliah(&self, id: &str) -> Result<bool> {
        self.repository.delete(&id).await
    }
}
