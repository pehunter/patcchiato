use std::collections::HashMap;

use aws_sdk_dynamodb::Client;

use crate::{
    backend::{ConflictError, LocationStore, ReviewStore},
    data::{Location, Review},
};

pub struct CloudReviewStore {
    reviews: HashMap<u32, Review>,
    dynamodb: Client,
}

impl CloudReviewStore {
    pub async fn new() -> Self {
        let shared_config = aws_config::load_from_env().await;
        Self {
            reviews: HashMap::<u32, Review>::new(),
            dynamodb: Client::new(&shared_config),
        }
    }
}

impl ReviewStore for CloudReviewStore {
    async fn add_review(&mut self, review: &Review) -> Result<u32, ConflictError> {
        //Get next ID
        let id = match self.reviews.keys().max() {
            Some(item) => item.clone(),
            None => 0,
        } + 1;

        //Create a copy of the review
        let mut review = review.clone();
        review.id = id;

        match self.reviews.insert(review.id, review) {
            Some(_) => Err(ConflictError),
            None => Ok(id),
        }
    }

    async fn get_review(&self, id: u32) -> Option<&Review> {
        let req = self
            .dynamodb
            .scan()
            .table_name("static-site-db")
            .send()
            .await;
        match req {
            Ok(data) => {
                dbg!(data.items());
                ()
            }
            Err(e) => {
                dbg!(e);
                ()
            }
        };
        self.reviews.get(&id)
    }

    async fn get_reviews_for(&self, location: &Location) -> Vec<u32> {
        self.reviews
            .iter()
            .filter(|review| review.1.location_id == location.id)
            .map(|review| *review.0)
            .collect()
    }
}

/* pub struct LocalLocationStore { locations: HashMap<u32, Location>, } impl LocalLocationStore { pub fn new() -> Self { Self { locations: HashMap::<u32, Location>::new(), } } }
impl LocationStore for LocalLocationStore {
    fn search_location(&self, params: crate::backend::SearchParams) -> Vec<&Location> {
        //Extract lat, long, and keyword
        //IF they are not present, default value will exclude them from the search
        let (lat, long) = (
            params.latitude.unwrap_or(-1.),
            params.longitude.unwrap_or(-1.),
        );

        let mut keyword = params.name.unwrap_or("".to_owned()).to_lowercase();
        if keyword.len() < 3 {
            keyword = "".to_string();
        }

        println!("{lat}, {long}, {keyword}");

        //Perform the search
        self.locations
            .iter()
            .filter(|loc| {
                (lat < 0. || long < 0.)
                    || (f32::abs(lat - loc.1.lat) < 1. && f32::abs(long - loc.1.long) < 1.)
            })
            .filter(|loc| (keyword.len() < 3) || loc.1.name.to_lowercase().contains(&keyword))
            .map(|loc| loc.1)
            .collect()
    }

    fn add_location(&mut self, location: &Location) -> Result<u32, ConflictError> {
        //Get next ID
        let id = match self.locations.keys().max() {
            Some(item) => item.clone(),
            None => 0,
        } + 1;

        //Create a copy of the location
        let mut location = location.clone();
        location.id = id;

        match self.locations.insert(location.id, location) {
            Some(_) => Err(ConflictError),
            None => Ok(id),
        }
    }

    fn get_location(&self, id: u32) -> Option<&Location> {
        self.locations.get(&id)
    }
} */
