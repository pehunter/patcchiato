#API Gateway
resource "aws_apigatewayv2_api" "gateway" {
  name          = "sip-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"]
    allow_headers = ["GET", "POST"]
  }
}
