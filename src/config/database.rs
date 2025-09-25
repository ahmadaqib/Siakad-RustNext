use sqlx::{Pool, MySql};
use std::env;

pub struct DatabaseConfig {
    pub pool: Pool<MySql>,
}

impl DatabaseConfig {
    pub async fn new() -> anyhow::Result<Self> {
        let database_url = env::var("DATABASE_URL")
            .unwrap_or_else(|_| "mysql://root:@localhost:3306/rust".to_string());
        
        let pool = sqlx::MySqlPool::connect(&database_url).await?;
        
        Ok(Self { pool })
    }
}
