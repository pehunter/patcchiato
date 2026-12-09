use std::str::FromStr;

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

use crate::backend::{LocationStore, ReviewStore};

// Struct containing all information for a review
#[derive(Serialize, Deserialize, Clone)]
pub struct Review {
    pub id: u32,
    pub location_id: u32,
    pub order: String,
    pub picture_url: String,
    pub coffee_type: String,
    pub temp: String,
    pub milk: String,
    pub rating: u32,
    pub description: String,
    pub date: DateTime<Utc>,
}

//Create a dummy review
impl Review {
    pub fn new(id: u32, location_id: u32) -> Self {
        Self {
            id,
            location_id,
            order: "Pumpkin Spice Latte".to_owned(),
            picture_url:
                "https://images.genius.com/828b00b450679dc76d00b68b0930299b.1000x1000x1.png"
                    .to_owned(),
            coffee_type: "Latte".to_owned(),
            temp: "Hot".to_owned(),
            milk: "Oat".to_owned(),
            rating: rand::random::<u32>() % 100,
            description: String::from_str(
                "Somewhere in the world
There is a father and a mother
And the father is a son who has a mother
The mother has a daughter
Who gets married to the brother of a mother
And they're all just tryna multiply with one another",
            )
            .unwrap(),
            date: Utc::now(),
        }
    }
}

//Struct containing all information related to location
#[derive(Serialize, Deserialize, Clone)]
pub struct Location {
    pub id: u32,
    pub name: String,
    pub lat: f32,
    pub long: f32,
    pub address: String,
}

impl Location {
    pub fn new(id: u32) -> Self {
        Self {
            id,
            name: "Da Cafe".to_owned(),
            lat: 89.99,
            long: 41.32,
            address: "11 Berkshire St, Roma, CN".to_owned(),
        }
    }
}

//State that must be shared in app
pub struct AppData<A, B>
where
    A: ReviewStore,
    B: LocationStore,
{
    pub reviews: A,
    pub locations: B,
}

impl<A, B> AppData<A, B>
where
    A: ReviewStore,
    B: LocationStore,
{
    pub fn new(review_store: A, location_store: B) -> Self {
        Self {
            reviews: review_store,
            locations: location_store,
        }
    }
}
