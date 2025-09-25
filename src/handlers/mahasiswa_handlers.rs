use crate::models::{CreateMahasiswaRequest, UpdateMahasiswaRequest};
use crate::services::MahasiswaService;
use actix_web::{web, HttpResponse, Result};

pub async fn create_mahasiswa(
    service: web::Data<MahasiswaService>,
    payload: web::Json<CreateMahasiswaRequest>,
) -> Result<HttpResponse> {
    match service.create_mahasiswa(payload.into_inner()).await {
        Ok(mahasiswa) => Ok(HttpResponse::Created().json(mahasiswa)),
        Err(e) => {
            if e.to_string().contains("sudah terdaftar") {
                Ok(HttpResponse::Conflict().json(serde_json::json!({
                    "error": e.to_string()
                })))
            } else {
                Ok(HttpResponse::BadRequest().json(serde_json::json!({
                    "error": e.to_string()
                })))
            }
        }
    }
}

pub async fn get_mahasiswa_by_id(
    service: web::Data<MahasiswaService>,
    path: web::Path<String>,
) -> Result<HttpResponse> {
    let id = path.into_inner();
    
    match service.get_mahasiswa_by_id(&id).await {
        Ok(Some(mahasiswa)) => Ok(HttpResponse::Ok().json(mahasiswa)),
        Ok(None) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mahasiswa tidak ditemukan"
        }))),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}

pub async fn get_mahasiswa_by_nim(
    service: web::Data<MahasiswaService>,
    path: web::Path<String>,
) -> Result<HttpResponse> {
    let nim = path.into_inner();
    
    match service.get_mahasiswa_by_nim(&nim).await {
        Ok(Some(mahasiswa)) => Ok(HttpResponse::Ok().json(mahasiswa)),
        Ok(None) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mahasiswa tidak ditemukan"
        }))),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}

pub async fn get_all_mahasiswa(
    service: web::Data<MahasiswaService>,
    query: web::Query<serde_json::Value>,
) -> Result<HttpResponse> {
    let limit = query.get("limit").and_then(|v| v.as_i64());
    let offset = query.get("offset").and_then(|v| v.as_i64());
    
    match service.get_all_mahasiswa(limit, offset).await {
        Ok(mahasiswa_list) => Ok(HttpResponse::Ok().json(mahasiswa_list)),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}

pub async fn update_mahasiswa(
    service: web::Data<MahasiswaService>,
    path: web::Path<String>,
    payload: web::Json<UpdateMahasiswaRequest>,
) -> Result<HttpResponse> {
    let id = path.into_inner();
    
    match service.update_mahasiswa(&id, payload.into_inner()).await {
        Ok(Some(mahasiswa)) => Ok(HttpResponse::Ok().json(mahasiswa)),
        Ok(None) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mahasiswa tidak ditemukan"
        }))),
        Err(e) => {
            if e.to_string().contains("sudah terdaftar") {
                Ok(HttpResponse::Conflict().json(serde_json::json!({
                    "error": e.to_string()
                })))
            } else {
                Ok(HttpResponse::BadRequest().json(serde_json::json!({
                    "error": e.to_string()
                })))
            }
        }
    }
}

pub async fn delete_mahasiswa(
    service: web::Data<MahasiswaService>,
    path: web::Path<String>,
) -> Result<HttpResponse> {
    let id = path.into_inner();
    
    match service.delete_mahasiswa(&id).await {
        Ok(true) => Ok(HttpResponse::NoContent().finish()),
        Ok(false) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mahasiswa tidak ditemukan"
        }))),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}
