use std::{collections::HashMap, str::FromStr};

use serde::{Serialize, Deserialize};
use chrono::{DateTime, Utc};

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
    pub date: DateTime<Utc>
}


impl Review {
    pub fn new(id: u32, location_id: u32) -> Self {
        Self {
            id,
            location_id,
            order: "Pumpkin Spice Latte".to_owned(),
            picture_url: "https://images.genius.com/828b00b450679dc76d00b68b0930299b.1000x1000x1.png".to_owned(),
            coffee_type: "Latte".to_owned(),
            temp: "Hot".to_owned(),
            milk: "Oat".to_owned(),
            rating: rand::random::<u32>() % 100,
            description: String::from_str("Somewhere in the world
There is a father and a mother
And the father is a son who has a mother
The mother has a daughter
Who gets married to the brother of a mother
And they're all just tryna multiply with one another").unwrap(),
            date: Utc::now()
        }
    }
}


#[derive(Serialize, Deserialize, Clone)]
pub struct CafeLocation {
    pub id: u32,
    pub name: String,
    pub lat: f32,
    pub long: f32,
    pub address: String
}

impl CafeLocation {
    pub fn new(id: u32) -> Self {
        Self {
            id,
            name: "Da Cafe".to_owned(),
            lat: 89.99,
            long: 41.32,
            address: "11 Berkshire St, Roma, CN".to_owned()
        }
    }
}

pub struct AppData {
    pub reviews: HashMap<u32, Review>,
    pub locations: HashMap<u32, CafeLocation>
}

impl AppData {
    pub fn new() -> Self {
        Self {
            reviews: HashMap::<u32, Review>::new(),
            locations: HashMap::<u32, CafeLocation>::new(),
        }
    }
}