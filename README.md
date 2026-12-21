# Patcchiato

A website where you can look at reviews I've left for different cafes I've been to.

You can currently access it at <b><a>d9s5j1n3xqdui.cloudfront.net</a></b>.

## Technical goals
 - Uses the following AWS services:
    - Cloudfront
    - DynamoDB
    - S3
    - API Gateway
    - Lambda
    - IAM/Policies
 - React frontend using Leaflet and Material UI
    - Map tiling uses OpenStreetMaps.
 - Rust lambda function using official AWS Rust SDK and Axum
 - Locally deployable
    - The URL for the API is injected, so <code>vite serve</code> can host the site.
    - Lambda function can be used as a regular server if lambda feature is not present.
 - Infrastructure as code with Terraform
    - <i>Note: Not exactly a one-step deployment process, but this is so the API and Cloudfront URLs can be injected into the frontend and readme.</i>
 - Automated deployment using Github Actions

## Todo
 - Authenticate POST requests
 - UI could be more intuitive
 - Leaflet markers not rendering
 - Image showcasing website in readme