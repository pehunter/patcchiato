pub mod data;

use std::sync::{Arc, Mutex};

use axum::extract::{Path, Query, State};
use axum::http::{HeaderValue, Method, StatusCode, header};
use axum::routing::post;
use axum::{Json, Router, routing::get};
use serde::Deserialize;
use serde_json::{Value, json};
use tower_http::cors::CorsLayer;

use crate::data::{AppData, CafeLocation, Review};


type AppState = Arc<Mutex<AppData>>;

#[tokio::main]
async fn main() {
    //Save stored reviews
    let review_store: AppState = Arc::new(Mutex::new(AppData::new()));

    //Cors
    let cors = CorsLayer::new()
        .allow_origin("*".parse::<HeaderValue>().unwrap())
        .allow_methods([Method::GET, Method::POST])
        .allow_headers([header::AUTHORIZATION, header::CONTENT_TYPE]);
    
    let router = Router::new()
        .route("/review", post(make_coffee))
        .route("/review/{id}", get(get_coffee))
        .route("/location", get(search_location).post(make_location))
        .route("/location/{id}", get(get_location))
        .route("/location/{id}/reviews", get(get_review_per_location))
        .with_state(review_store)
        .layer(cors);


    let listener = tokio::net::TcpListener::bind("0.0.0.0:1989").await.unwrap();
    axum::serve(listener, router).await.unwrap();
}

async fn get_coffee(
    Path(id): Path<u32>,
    State(state): State<AppState>,
) -> Result<Json<Value>, StatusCode> {
    let map = &state.lock().unwrap().reviews;
    match map.get(&id) {
        Some(review) => Ok(Json(json!(review))),
        None => Err(StatusCode::CONFLICT),
    }
}

async fn make_coffee(
    State(state): State<AppState>,
    Json(body): Json<Review>,
) -> (StatusCode, Json<Value>) {
    let map = &mut state.lock().unwrap().reviews;

    let id = match map.keys().max() {
        Some(item) => item.clone(),
        None => 0,
    } + 1;

    let mut double = body.clone();
    double.id = id;
    let serialized = json!(double);

    match map.insert(double.id, double) {
        None => (StatusCode::OK, Json(serialized)),
        Some(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!({}))),
    }
}

async fn get_location(
    Path(id): Path<u32>,
    State(state): State<AppState>,
) -> Result<Json<Value>, StatusCode> {
    let map = &mut state.lock().unwrap().locations;
    match map.get(&id) {
        Some(location) => Ok(Json(json!(location))),
        None => Err(StatusCode::CONFLICT),
    }
}

async fn make_location(
    State(state): State<AppState>,
    Json(body): Json<CafeLocation>,
) -> (StatusCode, Json<Value>) {
    let map = &mut state.lock().unwrap().locations;

    let id = match map.keys().max() {
        Some(item) => item.clone(),
        None => 0,
    } + 1;

    let mut double = body.clone();
    double.id = id;
    let serialized = json!(double);

    match map.insert(double.id, double) {
        None => (StatusCode::OK, Json(serialized)),
        Some(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!({}))),
    }
}

async fn get_review_per_location(
    State(state): State<AppState>,
    Path(cafe_id): Path<u32>,
) -> Json<Value> {
    let reviews = &mut state.lock().unwrap().reviews;

    let identified_reviews: Vec<&u32> = reviews
        .iter()
        .filter(|review| review.1.location_id == cafe_id)
        .map(|review| review.0)
        .collect();
    Json(json!(identified_reviews))
}

#[derive(Deserialize, Debug)]
struct SearchParams {
    latitude: Option<f32>,
    longitude: Option<f32>,
    name: Option<String>,
}


async fn search_location(
    State(state): State<AppState>,
    Query(params): Query<SearchParams>,
) -> Json<Value> {
    let locations = &mut state.lock().unwrap().locations;

    let (lat, long) = (
        params.latitude.unwrap_or(-1.),
        params.longitude.unwrap_or(-1.),
    );

    let mut keyword = params.name.unwrap_or("".to_owned()).to_lowercase();
    if keyword.len() < 3 {
        keyword = "".to_string();
    }
    
    println!("{lat}, {long}, {keyword}");

    let loc_iter: Vec<&CafeLocation> = locations
        .iter()
        .filter(|loc| {
            (lat < 0. || long < 0.)
                || (f32::abs(lat - loc.1.lat) < 2. && f32::abs(long - loc.1.long) < 2.)
        })
        .filter(|loc| (keyword.len() < 3) || loc.1.name.to_lowercase().contains(&keyword))
        .map(|loc| loc.1)
        .collect();

    Json(json!(loc_iter))
}
