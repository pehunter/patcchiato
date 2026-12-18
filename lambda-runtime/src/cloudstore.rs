use std::{collections::HashMap, sync::Arc, time::Duration};

use aws_sdk_dynamodb::{
    Client,
    types::AttributeValue::{self, N, S},
};
use aws_sdk_s3::{Client as S3Client, presigning::PresigningConfig};
use uuid::Uuid;

use crate::{
    backend::{AddReviewOutput, ConflictError, LocationStore, ReviewStore},
    data::{Location, Review},
};

pub struct CloudReviewStore {
    dynamodb: Arc<Client>,
    s3: Arc<S3Client>,
}

impl CloudReviewStore {
    pub fn new(dynamodb: Arc<Client>, s3: Arc<S3Client>) -> Self {
        Self { dynamodb, s3 }
    }

    //Get a presigned URL for an image
    pub async fn get_presigned_url(&self, key: &str) -> Option<String> {
        let presigned_config = PresigningConfig::expires_in(Duration::from_mins(5));

        let Ok(presigned_config) = presigned_config else {
            return None;
        };

        let url_req = self
            .s3
            .put_object()
            .bucket("sip-bucket-19230123")
            .key(key)
            .presigned(presigned_config)
            .await;

        match url_req {
            Ok(res) => Some(res.uri().to_owned()),
            Err(e) => {
                dbg!(e);
                None
            }
        }
    }
}

impl ReviewStore for CloudReviewStore {
    async fn add_review(&mut self, review: &Review) -> Result<AddReviewOutput, ConflictError> {
        for _ in 0..10 {
            //Get next ID and picture key
            let id = Uuid::new_v4().to_string();
            let key = format!("images/{}", &id);

            //Create a copy of the review with a randomly-assigned ID
            let mut review = review.clone();
            review.id = id;
            review.picture_url = key;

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

            match req {
                Ok(_) => {
                    //Try to s3
                    let presigned_url = self.get_presigned_url(&review.picture_url).await;

                    return Ok(AddReviewOutput {
                        id: review.id.clone(),
                        presigned_url,
                    });
                }
                Err(e) => {
                    dbg!(e);
                }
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
            Err(e) => {
                dbg!(e);
                None
            }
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
            Err(e) => {
                dbg!(e);
                vec![]
            }
        }
    }
}

pub struct CloudLocationStore {
    dynamodb: Arc<Client>,
}

impl CloudLocationStore {
    pub fn new(dynamodb: Arc<Client>) -> Self {
        Self { dynamodb }
    }
}

impl LocationStore for CloudLocationStore {
    async fn add_location(&mut self, location: &Location) -> Result<String, ConflictError> {
        for _ in 0..10 {
            //Get next ID
            let id = Uuid::new_v4().to_string();

            //Create a copy of the location with a randomly-assigned ID
            let mut location = location.clone();
            location.id = id;

            let req = self
                .dynamodb
                .put_item()
                .table_name("sip-location-table")
                .set_item(Some(
                    HashMap::<String, AttributeValue>::try_from(&location).unwrap(),
                ))
                .set_condition_expression(Some("attribute_not_exists(id)".to_owned()))
                .send()
                .await;

            match req {
                Ok(_) => return Ok(location.id.clone()),
                Err(e) => dbg!(e),
            };
        }
        Err(ConflictError)
    }

    async fn get_location(&self, id: String) -> Option<Location> {
        let req = self
            .dynamodb
            .scan()
            .table_name("sip-location-table")
            .filter_expression("id = :id")
            .expression_attribute_values(":id", S(id.clone()))
            .send()
            .await;

        match req {
            Ok(data) => data.items().first().map(|x| x.into()),
            Err(e) => {
                dbg!(e);
                None
            }
        }
    }

    async fn search_location(&self, params: crate::backend::SearchParams) -> Vec<Location> {
        //Parse search parameters
        let mut req = self.dynamodb.scan().table_name("sip-location-table");
        let mut filter_exp = "".to_owned();

        //Lat and long are present
        if let (Some(lat), Some(long)) = (params.latitude, params.longitude) {
            filter_exp = filter_exp
                + "(#lat BETWEEN :lat_min AND :lat_max AND #long BETWEEN :long_min AND :long_max)";
            req = req
                .expression_attribute_names("#lat", "lat")
                .expression_attribute_names("#long", "long")
                .expression_attribute_values(":lat_min", N((lat - 0.5).to_string()))
                .expression_attribute_values(":lat_max", N((lat + 0.5).to_string()))
                .expression_attribute_values(":long_min", N((long - 0.5).to_string()))
                .expression_attribute_values(":long_max", N((long + 0.5).to_string()))
        }

        //Keyword present
        'keyword_check: {
            if let Some(keyword) = params.name {
                if keyword.len() <= 3 {
                    break 'keyword_check;
                }

                //Append "AND" to filter if lat/long were read
                if filter_exp.len() > 0 {
                    filter_exp = filter_exp + " AND ";
                }

                //Append keyword check
                filter_exp = filter_exp + "(contains(#name, :keyword))";
                req = req
                    .expression_attribute_names("#name", "name")
                    .expression_attribute_values(":keyword", S(keyword));
            }
        }

        //If filter expression is still empty, then there are no valid search parameters.
        if filter_exp.is_empty() {
            return vec![];
        }

        //Set filter expression and issue request
        let results = req
            .set_filter_expression(Some(filter_exp).filter(|f| !f.is_empty()))
            .send()
            .await;

        //Return as Location vector
        match results {
            Ok(results) => results.items().iter().map(|v| v.into()).collect(),
            Err(e) => {
                dbg!(e);
                vec![]
            }
        }
    }
}
