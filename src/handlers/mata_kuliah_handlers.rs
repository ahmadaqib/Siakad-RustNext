use crate::models::{CreateMataKuliahRequest, UpdateMataKuliahRequest};
use crate::services::MataKuliahService;
use actix_web::{web, HttpResponse, Result};

pub async fn create_mata_kuliah(
    service: web::Data<MataKuliahService>,
    payload: web::Json<CreateMataKuliahRequest>,
) -> Result<HttpResponse> {
    match service.create_mata_kuliah(payload.into_inner()).await {
        Ok(mata_kuliah) => Ok(HttpResponse::Created().json(mata_kuliah)),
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

pub async fn get_mata_kuliah_by_id(
    service: web::Data<MataKuliahService>,
    path: web::Path<String>,
) -> Result<HttpResponse> {
    let id = path.into_inner();
    
    match service.get_mata_kuliah_by_id(&id).await {
        Ok(Some(mata_kuliah)) => Ok(HttpResponse::Ok().json(mata_kuliah)),
        Ok(None) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mata kuliah tidak ditemukan"
        }))),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}

pub async fn get_mata_kuliah_by_kode(
    service: web::Data<MataKuliahService>,
    path: web::Path<String>,
) -> Result<HttpResponse> {
    let kode = path.into_inner();
    
    match service.get_mata_kuliah_by_kode(&kode).await {
        Ok(Some(mata_kuliah)) => Ok(HttpResponse::Ok().json(mata_kuliah)),
        Ok(None) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mata kuliah tidak ditemukan"
        }))),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}

pub async fn get_all_mata_kuliah(
    service: web::Data<MataKuliahService>,
    query: web::Query<serde_json::Value>,
) -> Result<HttpResponse> {
    let limit = query.get("limit").and_then(|v| v.as_i64());
    let offset = query.get("offset").and_then(|v| v.as_i64());
    
    match service.get_all_mata_kuliah(limit, offset).await {
        Ok(mata_kuliah_list) => Ok(HttpResponse::Ok().json(mata_kuliah_list)),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}

pub async fn update_mata_kuliah(
    service: web::Data<MataKuliahService>,
    path: web::Path<String>,
    payload: web::Json<UpdateMataKuliahRequest>,
) -> Result<HttpResponse> {
    let id = path.into_inner();
    
    match service.update_mata_kuliah(&id, payload.into_inner()).await {
        Ok(Some(mata_kuliah)) => Ok(HttpResponse::Ok().json(mata_kuliah)),
        Ok(None) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mata kuliah tidak ditemukan"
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

pub async fn delete_mata_kuliah(
    service: web::Data<MataKuliahService>,
    path: web::Path<String>,
) -> Result<HttpResponse> {
    let id = path.into_inner();
    
    match service.delete_mata_kuliah(&id).await {
        Ok(true) => Ok(HttpResponse::NoContent().finish()),
        Ok(false) => Ok(HttpResponse::NotFound().json(serde_json::json!({
            "error": "Mata kuliah tidak ditemukan"
        }))),
        Err(e) => Ok(HttpResponse::InternalServerError().json(serde_json::json!({
            "error": e.to_string()
        }))),
    }
}
