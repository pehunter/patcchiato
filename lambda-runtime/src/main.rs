pub mod backend;
pub mod cloudstore;
pub mod data;
pub mod localstore;

use std::env::set_var;
use std::sync::Arc;

use aws_sdk_dynamodb::Client;
use aws_sdk_s3::Client as S3Client;
use axum::extract::{Path, Query, State};
use axum::http::{HeaderValue, Method, StatusCode, header};
use axum::routing::post;
use axum::{Json, Router, routing::get};
use lambda_http::{run, tracing};
use serde_json::{Value, json};
use tokio::sync::Mutex;
use tower_http::cors::CorsLayer;

use crate::backend::{LocationStore, ReviewStore, SearchParams};
use crate::cloudstore::{CloudLocationStore, CloudReviewStore};
use crate::data::{AppData, Location, Review};

type AppState<A, B> = Arc<Mutex<AppData<A, B>>>;

#[tokio::main]
async fn main() {
    //Setup DynamoDB
    let shared_config = aws_config::load_from_env().await;
    let dynamodb = Client::new(&shared_config);
    let s3 = S3Client::new(&shared_config);

    //Use reference count so one client can be used by two cloud stores
    let dy_rc = Arc::new(dynamodb);
    let s3_rc = Arc::new(s3);

    //Create review and location stores
    let review_store = CloudReviewStore::new(Arc::clone(&dy_rc), Arc::clone(&s3_rc));
    let location_store = CloudLocationStore::new(Arc::clone(&dy_rc));
    let app_state: AppState<CloudReviewStore, CloudLocationStore> =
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

    if cfg!(feature = "lambda") {
        println!("Running server using lambda..");

        //I guess this is ok since it's not multi threaded yet
        unsafe {
            set_var("AWS_LAMBDA_HTTP_IGNORE_STAGE_IN_PATH", "true");
        }

        tracing::init_default_subscriber();

        run(router).await.unwrap();
    } else {
        println!("Running server using axum serve..");
        let listener = tokio::net::TcpListener::bind("0.0.0.0:1989").await.unwrap();
        axum::serve(listener, router).await.unwrap();
    }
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
        Ok(out) => (StatusCode::OK, Json(json!(out))),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!(()))),
    }
}

//Retrieve a location with the given ID from the location store
async fn get_location<A, B>(
    Path(id): Path<String>,
    State(state): State<AppState<A, B>>,
) -> Result<Json<Value>, StatusCode>
where
    A: ReviewStore,
    B: LocationStore,
{
    let location_store = &state.lock().await.locations;
    match location_store.get_location(id).await {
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

    match location_store.add_location(&body).await {
        Ok(id) => (StatusCode::OK, Json(json!(id))),
        Err(_) => (StatusCode::INTERNAL_SERVER_ERROR, Json(json!(()))),
    }
}

//Get reviews for a location
async fn get_review_per_location<A, B>(
    State(state): State<AppState<A, B>>,
    Path(id): Path<String>,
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
        if let Some(location) = location_store.get_location(id).await {
            review_store.get_reviews_for(&location).await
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
    Json(json!(&location_store.search_location(params).await))
}
