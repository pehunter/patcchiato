#API Routes
resource "aws_apigatewayv2_route" "get-review" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /review/{id}"
}

resource "aws_apigatewayv2_route" "search-review" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /review"
}

resource "aws_apigatewayv2_route" "add-review" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "POST /review"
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
