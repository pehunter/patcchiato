use std::{collections::HashMap, str::FromStr};

use aws_sdk_dynamodb::{
    error::BuildError,
    types::{AttributeValue, PutRequest, builders::PutRequestBuilder},
};
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

use crate::backend::{LocationStore, ReviewStore};

//AWS attribute value conversion
//Exists -> Attr. Type -> Literal Value
fn av_as_utype<T: FromStr>(val: Option<&AttributeValue>, fb: T) -> T {
    let Some(v) = val else {
        return fb;
    };

    let Ok(v) = v.as_n() else {
        return fb;
    };

    if let Ok(v) = v.parse::<T>() {
        return v;
    }
    return fb;
}

fn av_as_string(val: Option<&AttributeValue>, fb: &str) -> String {
    let Some(v) = val else {
        return fb.to_owned();
    };

    if let Ok(v) = v.as_s() {
        return v.to_owned();
    };
    return fb.to_owned();
}

// Struct containing all information for a review
#[derive(Serialize, Deserialize, Clone, Debug)]
pub struct Review {
    pub id: String,
    pub location_id: String,
    pub order: String,
    pub picture_url: String,
    pub coffee_type: String,
    pub temp: String,
    pub milk: String,
    pub rating: u32,
    pub description: String,
    pub date: DateTime<Utc>,
}

//Convert AWS dynamodb response into Review
impl From<&HashMap<String, AttributeValue>> for Review {
    fn from(value: &HashMap<String, AttributeValue>) -> Self {
        Self {
            location_id: av_as_string(value.get("location_id"), ""),
            id: av_as_string(value.get("id"), ""),
            order: av_as_string(value.get("order"), ""),
            picture_url: av_as_string(value.get("picture_url"), ""),
            coffee_type: av_as_string(value.get("coffee_type"), ""),
            temp: av_as_string(value.get("temp"), ""),
            milk: av_as_string(value.get("milk"), ""),
            rating: av_as_utype::<u32>(value.get("rating"), 0),
            description: av_as_string(value.get("description"), ""),
            date: av_as_string(value.get("date"), &Utc::now().to_rfc3339())
                .parse::<DateTime<Utc>>()
                .unwrap(),
        }
    }
}

//Convert struct into a PutItem request
impl TryFrom<&Review> for HashMap<String, AttributeValue> {
    type Error = BuildError;

    fn try_from(value: &Review) -> Result<Self, Self::Error> {
        Ok(HashMap::from([
            ("id".to_owned(), AttributeValue::S(value.id.clone())),
            (
                "location_id".to_owned(),
                AttributeValue::S(value.location_id.clone()),
            ),
            (
                "rating".to_owned(),
                AttributeValue::N(value.rating.to_string()),
            ),
            ("order".to_owned(), AttributeValue::S(value.order.clone())),
            (
                "picture_url".to_owned(),
                AttributeValue::S(value.picture_url.clone()),
            ),
            ("temp".to_owned(), AttributeValue::S(value.temp.clone())),
            ("milk".to_owned(), AttributeValue::S(value.milk.clone())),
            (
                "description".to_owned(),
                AttributeValue::S(value.description.clone()),
            ),
            (
                "date".to_owned(),
                AttributeValue::S(value.date.to_rfc3339()),
            ),
        ]))
    }
}

//Struct containing all information related to location
#[derive(Serialize, Deserialize, Clone)]
pub struct Location {
    pub id: String,
    pub name: String,
    pub lat: f32,
    pub long: f32,
    pub address: String,
}

//Convert AWS dynamodb response into Location
impl From<&HashMap<String, AttributeValue>> for Location {
    fn from(value: &HashMap<String, AttributeValue>) -> Self {
        Self {
            id: av_as_string(value.get("id"), ""),
            name: av_as_string(value.get("name"), ""),
            lat: av_as_utype::<f32>(value.get("lat"), 0.0),
            long: av_as_utype::<f32>(value.get("long"), 0.0),
            address: av_as_string(value.get("address"), ""),
        }
    }
}

//Convert struct into a PutItem request
impl TryFrom<&Location> for HashMap<String, AttributeValue> {
    type Error = BuildError;

    fn try_from(value: &Location) -> Result<Self, Self::Error> {
        Ok(HashMap::from([
            ("id".to_owned(), AttributeValue::S(value.id.clone())),
            ("name".to_owned(), AttributeValue::S(value.name.clone())),
            ("lat".to_owned(), AttributeValue::N(value.lat.to_string())),
            ("long".to_owned(), AttributeValue::N(value.long.to_string())),
            (
                "address".to_owned(),
                AttributeValue::S(value.address.clone()),
            ),
        ]))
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
