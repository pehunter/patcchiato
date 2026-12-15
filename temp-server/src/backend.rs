use std::fmt;

use serde::Deserialize;

use crate::data::{Location, Review};

//Search parameters for location
#[derive(Deserialize, Debug)]
pub struct SearchParams {
    pub latitude: Option<f32>,
    pub longitude: Option<f32>,
    pub name: Option<String>,
}

#[derive(Debug, Clone)]
pub struct ConflictError;

impl fmt::Display for ConflictError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "item already exists")
    }
}

pub trait ReviewStore {
    async fn add_review(&mut self, review: &Review) -> Result<String, ConflictError>;
    async fn get_review(&self, id: String) -> Option<Review>;
    async fn get_reviews_for(&self, location: &Location) -> Vec<String>;
}

pub trait LocationStore {
    async fn search_location(&self, params: SearchParams) -> Vec<Location>;
    async fn add_location(&mut self, location: &Location) -> Result<String, ConflictError>;
    async fn get_location(&self, id: String) -> Option<Location>;
}
