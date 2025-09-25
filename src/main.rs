mod config;
mod models;
mod repositories;
mod services;
mod handlers;

use actix_web::{get, web, App, HttpServer, Responder, HttpResponse};
use actix_cors::Cors;
use config::DatabaseConfig;
use repositories::{MahasiswaRepository, MataKuliahRepository};
use services::{MahasiswaService, MataKuliahService};

#[get("/health")]
async fn health() -> impl Responder {
    HttpResponse::Ok().json(serde_json::json!({
        "status": "ok",
        "message": "SIAKAD API is running"
    }))
}

#[actix_web::main]
async fn main() -> std::io::Result<()> {
    let port: u16 = std::env::var("PORT").ok().and_then(|s| s.parse().ok()).unwrap_or(8080);
    
    // Setup database connection
    let db_config = DatabaseConfig::new().await
        .map_err(|e| {
            eprintln!("Failed to connect to database: {}", e);
            std::io::Error::new(std::io::ErrorKind::Other, "Database connection failed")
        })?;
    
    println!("Database connected successfully");
    println!("Starting SIAKAD API server on 0.0.0.0:{}", port);

    // Initialize repositories
    let mahasiswa_repo = MahasiswaRepository::new(db_config.pool.clone());
    let mata_kuliah_repo = MataKuliahRepository::new(db_config.pool.clone());

    // Initialize services
    let mahasiswa_service = MahasiswaService::new(mahasiswa_repo);
    let mata_kuliah_service = MataKuliahService::new(mata_kuliah_repo);

    HttpServer::new(move || {
        // Setup CORS
        let cors = Cors::default()
            .allowed_origin("http://localhost:3000")
            .allowed_methods(vec!["GET", "POST", "PUT", "DELETE"])
            .allowed_headers(vec!["Content-Type", "Authorization"])
            .max_age(3600);

        App::new()
            .wrap(cors)
            .app_data(web::Data::new(mahasiswa_service.clone()))
            .app_data(web::Data::new(mata_kuliah_service.clone()))
            .service(health)
            // Mahasiswa routes
            .route("/mahasiswa", web::post().to(handlers::create_mahasiswa))
            .route("/mahasiswa", web::get().to(handlers::get_all_mahasiswa))
            .route("/mahasiswa/{id}", web::get().to(handlers::get_mahasiswa_by_id))
            .route("/mahasiswa/nim/{nim}", web::get().to(handlers::get_mahasiswa_by_nim))
            .route("/mahasiswa/{id}", web::put().to(handlers::update_mahasiswa))
            .route("/mahasiswa/{id}", web::delete().to(handlers::delete_mahasiswa))
            // Mata Kuliah routes
            .route("/mata-kuliah", web::post().to(handlers::create_mata_kuliah))
            .route("/mata-kuliah", web::get().to(handlers::get_all_mata_kuliah))
            .route("/mata-kuliah/{id}", web::get().to(handlers::get_mata_kuliah_by_id))
            .route("/mata-kuliah/kode/{kode}", web::get().to(handlers::get_mata_kuliah_by_kode))
            .route("/mata-kuliah/{id}", web::put().to(handlers::update_mata_kuliah))
            .route("/mata-kuliah/{id}", web::delete().to(handlers::delete_mata_kuliah))
    })
    .bind(("0.0.0.0", port))?
    .run()
    .await
}