# Patcchiato

A website where you can look at reviews I've left for different cafes.

You can access it [here](https://dm6s9osxothcv.cloudfront.net/).

## Technical goals

- Uses the following AWS services:
    - Cloudfront
    - DynamoDB
    - S3
    - API Gateway
    - Lambda
    - IAM/Policies
    - Cognito
- Identity management using OAuth
- React frontend using Leaflet and Material UI
    - Map tiling uses OpenStreetMaps.
- Rust lambda function using official AWS Rust SDK and Axum
- Locally deployable
    - The URL for the API is injected, so <code>vite serve</code> can host the site.
    - Lambda function can be used as a regular server if lambda feature is not present.
- Infrastructure as code with Terraform
    - <i>Note: Not exactly a one-step deployment process, but this is so the API and Cloudfront URLs can be injected into the frontend and readme.</i>
- Automated deployment using Github Actions

## Screenshots

<table>
<thead>
<tr>
<td align="center">Map View</td>
<td align="center">Review List</td>
<td align="center">Add Review</td>
</tr>
</thead>
<tbody>
<tr>
<td>
<img src="screenshots/IMG_1017.jpeg" alt="Map view" width=300/>
</td>
<td>
<img src="screenshots/IMG_1018.jpeg" alt="Review list" width=300/>
</td>
<td>
<img src="screenshots/IMG_1019.jpeg" alt="Add review" width=300/>
</td>
</tr>
</tbody>
</table>

## Todo

- UI could be more intuitive
