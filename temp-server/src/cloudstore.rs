use std::collections::HashMap;

use aws_sdk_dynamodb::{
    Client,
    types::AttributeValue::{self, S},
};
use uuid::Uuid;

use crate::{
    backend::{ConflictError, ReviewStore},
    data::{Location, Review},
};

pub struct CloudReviewStore {
    dynamodb: Client,
}

impl CloudReviewStore {
    pub async fn new() -> Self {
        let shared_config = aws_config::load_from_env().await;
        Self {
            dynamodb: Client::new(&shared_config),
        }
    }
}

impl ReviewStore for CloudReviewStore {
    async fn add_review(&mut self, review: &Review) -> Result<String, ConflictError> {
        for _ in 0..10 {
            //Get next ID
            let id = Uuid::new_v4().to_string();

            //Create a copy of the review with a randomly-assigned ID
            let mut review = review.clone();
            review.id = id;

            let req = self
                .dynamodb
                .put_item()
                .table_name("sip-review-table")
                .set_item(Some(
                    HashMap::<String, AttributeValue>::try_from(&review).unwrap(),
                ))
                .set_condition_expression(Some("attribute_not_exists(id)".to_owned()))
                .send()
                .await;

            if req.is_ok() {
                return Ok(review.id.clone());
            };
        }
        Err(ConflictError)
    }

    async fn get_review(&self, id: String) -> Option<Review> {
        let req = self
            .dynamodb
            .scan()
            .table_name("sip-review-table")
            .filter_expression("id = :id")
            .expression_attribute_values(":id", S(id.clone()))
            .send()
            .await;

        match req {
            Ok(data) => data.items().first().map(|x| x.into()),
            Err(e) => None,
        }
    }

    async fn get_reviews_for(&self, location: &Location) -> Vec<String> {
        let req = self
            .dynamodb
            .scan()
            .table_name("sip-review-table")
            .filter_expression("location_id = :location_id")
            .expression_attribute_values(":location_id", S(location.id.to_string()))
            .send()
            .await;

        match req {
            Ok(data) => data.items().iter().map(|x| Review::from(x).id).collect(),
            Err(e) => vec![],
        }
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
