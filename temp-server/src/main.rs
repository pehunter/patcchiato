pub mod backend;
pub mod cloudstore;
pub mod data;
pub mod localstore;

use std::sync::Arc;

use axum::extract::{Path, Query, State};
use axum::http::{HeaderValue, Method, StatusCode, header};
use axum::routing::post;
use axum::{Json, Router, routing::get};
use serde_json::{Value, json};
use tokio::sync::Mutex;
use tower_http::cors::CorsLayer;

use crate::backend::{LocationStore, ReviewStore, SearchParams};
use crate::cloudstore::CloudReviewStore;
use crate::data::{AppData, Location, Review};
use crate::localstore::{LocalLocationStore, LocalReviewStore};

type AppState<A, B> = Arc<Mutex<AppData<A, B>>>;

#[tokio::main]
async fn main() {
    //Create review and location stores
    let review_store = CloudReviewStore::new().await;
    let location_store = LocalLocationStore::new();
    let app_state: AppState<CloudReviewStore, LocalLocationStore> =
        Arc::new(Mutex::new(AppData::new(review_store, location_store)));

    //Cors
    let cors = CorsLayer::new()
        .allow_origin("*".parse::<HeaderValue>().unwrap())
        .allow_methods([Method::GET, Method::POST])
        .allow_headers([header::AUTHORIZATION, header::CONTENT_TYPE]);

    //Setup router with routes, app state, and CORS layer
    let router = Router::new()
        .route("/review", post(make_review))
        .route("/review/{id}", get(get_review))
        .route("/location", get(search_location).post(make_location))
        .route("/location/{id}", get(get_location))
        .route("/location/{id}/reviews", get(get_review_per_location))
        .with_state(app_state)
        .layer(cors);

    let listener = tokio::net::TcpListener::bind("0.0.0.0:1989").await.unwrap();
    axum::serve(listener, router).await.unwrap();
}

//Retrieve a review from review store with specified ID
async fn get_review<A, B>(
    Path(id): Path<String>,
    State(state): State<AppState<A, B>>,
) -> Result<Json<Value>, StatusCode>
where
    A: ReviewStore,
    B: LocationStore,
{
    let review_store = &state.lock().await.reviews;
    match review_store.get_review(id).await {
        Some(review) => Ok(Json(json!(review))),
        None => Err(StatusCode::NOT_FOUND),
    }
}

//Add a new review to the review store. The ID of the new review is returned.
async fn make_review<A, B>(
    State(state): State<AppState<A, B>>,
    Json(body): Json<Review>,
) -> (StatusCode, Json<Value>)
where
    A: ReviewStore,
    B: LocationStore,
{
    let review_store = &mut state.lock().await.reviews;

    match review_store.add_review(&body).await {
        Ok(id) => (StatusCode::OK, Json(json!(id))),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!(()))),
    }
}

//Retrieve a location with the given ID from the location store
async fn get_location<A, B>(
    Path(id): Path<u32>,
    State(state): State<AppState<A, B>>,
) -> Result<Json<Value>, StatusCode>
where
    A: ReviewStore,
    B: LocationStore,
{
    let location_store = &state.lock().await.locations;
    match location_store.get_location(id) {
        Some(location) => Ok(Json(json!(location))),
        None => Err(StatusCode::NOT_FOUND),
    }
}

//Add a new location to the location store, returning the ID of the new location
async fn make_location<A, B>(
    State(state): State<AppState<A, B>>,
    Json(body): Json<Location>,
) -> (StatusCode, Json<Value>)
where
    A: ReviewStore,
    B: LocationStore,
{
    let location_store = &mut state.lock().await.locations;

    match location_store.add_location(&body) {
        Ok(id) => (StatusCode::OK, Json(json!(id))),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!(()))),
    }
}

//Get reviews for a location
async fn get_review_per_location<A, B>(
    State(state): State<AppState<A, B>>,
    Path(id): Path<u32>,
) -> Json<Value>
where
    A: ReviewStore,
    B: LocationStore,
{
    let app_state = &mut state.lock().await;
    let review_store = &app_state.reviews;
    let location_store = &app_state.locations;

    //Attempt to location and reviews under it
    Json(json!(
        if let Some(location) = location_store.get_location(id) {
            review_store.get_reviews_for(location).await
        } else {
            Vec::<String>::new()
        }
    ))
}

//Search location store for locations that meet the search parameters
async fn search_location<A, B>(
    State(state): State<AppState<A, B>>,
    Query(params): Query<SearchParams>,
) -> Json<Value>
where
    A: ReviewStore,
    B: LocationStore,
{
    let location_store = &mut state.lock().await.locations;
    Json(json!(&location_store.search_location(params)))
}
