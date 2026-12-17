use std::collections::HashMap;

use crate::{
    backend::{AddReviewOutput, ConflictError, LocationStore, ReviewStore},
    data::{Location, Review},
};

pub struct LocalReviewStore {
    reviews: HashMap<String, Review>,
}

impl LocalReviewStore {
    pub fn new() -> Self {
        Self {
            reviews: HashMap::<String, Review>::new(),
        }
    }
}

impl ReviewStore for LocalReviewStore {
    async fn add_review(&mut self, review: &Review) -> Result<AddReviewOutput, ConflictError> {
        //Get next ID
        let id = self.reviews.keys().count() + 1;
        let id = id.to_string();

        //Create a copy of the review
        let mut review = review.clone();
        review.id = id.clone();

        match self.reviews.insert(id.clone(), review) {
            Some(_) => Err(ConflictError),
            None => Ok(AddReviewOutput {
                id,
                presigned_url: None,
            }),
        }
    }

    async fn get_review(&self, id: String) -> Option<Review> {
        self.reviews.get(&id).cloned()
    }

    async fn get_reviews_for(&self, location: &Location) -> Vec<String> {
        self.reviews
            .iter()
            .filter(|review| review.1.location_id == location.id.to_string())
            .map(|review| review.0.clone())
            .collect()
    }
}

pub struct LocalLocationStore {
    locations: HashMap<String, Location>,
}

impl LocalLocationStore {
    pub fn new() -> Self {
        Self {
            locations: HashMap::<String, Location>::new(),
        }
    }
}

impl LocationStore for LocalLocationStore {
    async fn search_location(&self, params: crate::backend::SearchParams) -> Vec<Location> {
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
            .map(|loc| loc.1.clone())
            .collect()
    }

    async fn add_location(&mut self, location: &Location) -> Result<String, ConflictError> {
        //Get next ID
        let id = self.locations.keys().count() + 1;
        let id = id.to_string();

        //Create a copy of the location
        let mut location = location.clone();
        location.id = id.clone();

        match self.locations.insert(id.clone(), location) {
            Some(_) => Err(ConflictError),
            None => Ok(id),
        }
    }

    async fn get_location(&self, id: String) -> Option<Location> {
        self.locations.get(&id).cloned()
    }
}
