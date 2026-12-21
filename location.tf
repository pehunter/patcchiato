#API Routes
resource "aws_apigatewayv2_route" "get-location" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /location/{id}"
  target    = "integrations/${aws_apigatewayv2_integration.lambda-integration.id}"
}

resource "aws_apigatewayv2_route" "get-reviews-location" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /location/{id}/reviews"
  target    = "integrations/${aws_apigatewayv2_integration.lambda-integration.id}"
}

resource "aws_apigatewayv2_route" "search-location" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /location"
  target    = "integrations/${aws_apigatewayv2_integration.lambda-integration.id}"
}

resource "aws_apigatewayv2_route" "add-location" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "POST /location"
  target    = "integrations/${aws_apigatewayv2_integration.lambda-integration.id}"

  authorization_type = "JWT"
  authorizer_id      = aws_apigatewayv2_authorizer.post-request-protection.id
}

#DynamoDB
resource "aws_dynamodb_table" "location-table" {
  name           = "sip-location-table"
  billing_mode   = "PROVISIONED"
  read_capacity  = 4
  write_capacity = 4
  hash_key       = "id"

  attribute {
    name = "id"
    type = "S"
  }

  tags = {
    Name        = "sip-location-table"
    Environment = "production"
  }
}
