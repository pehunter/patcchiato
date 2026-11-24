use std::str::FromStr;

use serde::{Serialize, Deserialize};
use chrono::{DateTime, Utc};

#[derive(Serialize, Deserialize, Clone)]
pub struct Review {
    pub id: u32,
    pub order: String,
    pub picture_url: String,
    pub coffee_type: String,
    pub milk: String,
    pub rating: u32,
    pub description: String,
    pub date: DateTime<Utc>
}

impl Review {
    pub fn new(id: u32) -> Self {
        Self {
            id,
            order: "Pumpkin Spice Latte".to_owned(),
            picture_url: "https://images.genius.com/828b00b450679dc76d00b68b0930299b.1000x1000x1.png".to_owned(),
            coffee_type: "Latte".to_owned(),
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