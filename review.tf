#API Routes
resource "aws_apigatewayv2_route" "get-review" {
  api_id    = aws_apigatewayv2_api.gateway.id
  route_key = "GET /review/{id}"
  target    = "integrations/${aws_apigatewayv2_integration.get-review-integration.id}"
}

resource "aws_apigatewayv2_integration" "get-review-integration" {
  api_id           = aws_apigatewayv2_api.gateway.id
  integration_type = "AWS_PROXY"

  description        = "Accesses DynamoDB to pull review with the given ID"
  integration_method = "POST"
  integration_uri    = aws_lambda_function.lambda-server.invoke_arn

  payload_format_version = "2.0"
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
