#API Routes
resource "aws_apigatewayv2_route" "get-review" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /review/{id}"
  target    = "integrations/${aws_apigatewayv2_integration.lambda-integration.id}"
}

resource "aws_apigatewayv2_route" "add-review" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "POST /review"
  target    = "integrations/${aws_apigatewayv2_integration.lambda-integration.id}"

  authorization_type = "JWT"
  authorizer_id      = aws_apigatewayv2_authorizer.post-request-protection.id
}

#DynamoDB
resource "aws_dynamodb_table" "review-table" {
  name           = "sip-review-table"
  billing_mode   = "PROVISIONED"
  read_capacity  = 4
  write_capacity = 4
  hash_key       = "id"

  attribute {
    name = "id"
    type = "S"
  }

  tags = {
    Name        = "sip-review-table"
    Environment = "production"
  }
}
