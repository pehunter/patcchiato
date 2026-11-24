pub mod data;

use std::collections::HashMap;
use std::sync::{Arc, Mutex};

use axum::http::StatusCode;
use axum::routing::post;
use axum::{Json, Router, routing::get};
use axum::extract::{Path, State};
use serde_json::{Value, json};

use crate::data::Review;


type AppState = Arc<Mutex<HashMap<u32, Review>>>;

#[tokio::main]
async fn main() {
    //Save stored reviews
    let review_store: AppState = Arc::new(Mutex::new(HashMap::<u32, Review>::new()));

    let router = Router::new()
    .route("/coffee", post(make_coffee))
    .route("/coffee/{id}", get(get_coffee))
    .with_state(review_store);
    
    let listener = tokio::net::TcpListener::bind("0.0.0.0:5432").await.unwrap();
    axum::serve(listener, router).await.unwrap();
}

async fn get_coffee(Path(id): Path<u32>, State(state): State<AppState>) -> Result<Json<Value>, StatusCode> {
    let map = state.lock().unwrap();
    match map.get(&id) {
        Some(review) => Ok(Json(json!(review))),
        None => Err(StatusCode::CONFLICT)
    }
}

async fn make_coffee(State(state): State<AppState>, Json(body): Json<Review>) -> (StatusCode, Json<Value>) {
    let mut map = state.lock().unwrap();

    let id = match map.keys().max() {
        Some(item) => item.clone(),
        None => 0
    } + 1;
    
    println!("{id}");
    println!("{}", body.description);

    match map.insert(id, body.clone()) {
        None => (StatusCode::OK, Json(json!(body))),
        Some(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!({})))                
    } 
}