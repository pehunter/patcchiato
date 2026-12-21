#API Gateway
resource "aws_apigatewayv2_api" "gateway" {
  name          = "sip-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"]
    allow_headers = ["Content-Type", "Authorization"]
    allow_methods = ["GET", "POST"]
  }
}

resource "aws_apigatewayv2_stage" "api-default-stage" {
  api_id      = aws_apigatewayv2_api.gateway.id
  name        = "$default"
  auto_deploy = true

  depends_on = [aws_apigatewayv2_route.add-location, aws_apigatewayv2_route.add-review, aws_apigatewayv2_route.get-location, aws_apigatewayv2_route.get-review, aws_apigatewayv2_route.get-reviews-location, aws_apigatewayv2_route.search-location]
}

resource "aws_apigatewayv2_integration" "lambda-integration" {
  api_id           = aws_apigatewayv2_api.gateway.id
  integration_type = "AWS_PROXY"

  description        = "Trigger Lambda to manage review & location CR(UD)"
  integration_method = "POST"
  integration_uri    = aws_lambda_function.lambda-server.invoke_arn

  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_authorizer" "post-request-protection" {
  name             = "PostProtect"
  api_id           = aws_apigatewayv2_api.gateway.id
  authorizer_type  = "JWT"
  identity_sources = ["$request.header.Authorization"]

  jwt_configuration {
    issuer   = "https://${aws_cognito_user_pool.patcchiato-pool.endpoint}"
    audience = [aws_cognito_user_pool_client.patcchiato-app-client.id]
  }
}

#Lambda

data "archive_file" "lambda-archive" {
  type        = "zip"
  source_file = "artifacts/lambda/lambda-runtime/bootstrap"
  output_path = "artifacts/lambda/lambda-runtime/bootstrap.zip"
}

resource "aws_lambda_function" "lambda-server" {
  filename      = data.archive_file.lambda-archive.output_path
  function_name = "sip-lambda-runtime"
  role          = aws_iam_role.lambda-role.arn
  handler       = "bootstrap"
  code_sha256   = data.archive_file.lambda-archive.output_base64sha256
  runtime       = "provided.al2023"
}

#Policy: allow lambda to be invoked from API
data "aws_iam_policy_document" "lambda-api-policy" {
  statement {
    sid    = "AllowsAPIGatewayInvoke"
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["apigateway.amazonaws.com"]
    }

    actions = ["lambda:InvokeFunction"]

    resources = [aws_lambda_function.lambda-server.arn]

    condition {
      test     = "ArnLike"
      variable = "AWS:SourceArn"
      values   = ["${aws_apigatewayv2_api.gateway.execution_arn}/*/*/*"] //@pehunter uhh
    }
  }
}

resource "aws_lambda_resource_policy" "lambda-api-trigger" {
  resource_arn = aws_lambda_function.lambda-server.arn
  policy       = data.aws_iam_policy_document.lambda-api-policy.json
}


#Policy: permissions lambda function needs
data "aws_iam_policy_document" "lambda-exec-policy" {
  statement {
    sid    = "LambdaExecPolicy"
    effect = "Allow"

    actions = [
      "dynamodb:GetItem",
      "dynamodb:UpdateItem",
      "dynamodb:PutItem",
      "dynamodb:Scan",
      "s3:PutObject",
    ]

    resources = [aws_dynamodb_table.location-table.arn, aws_dynamodb_table.review-table.arn, "${aws_s3_bucket.static.arn}/*", "${aws_s3_bucket.static.arn}/images/*"]
  }
}

#Allow lambdas to assume this role
data "aws_iam_policy_document" "lambda-role-target" {
  statement {
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }

    actions = ["sts:AssumeRole"]
  }
}

#Role that can be assumed by lambda
resource "aws_iam_role" "lambda-role" {
  name               = "lambda-exec-role"
  assume_role_policy = data.aws_iam_policy_document.lambda-role-target.json
}

#Attach necessary lambda permissions to the lambda role
resource "aws_iam_role_policy" "lambda-exec-role-perms" {
  name = "lambda-exec-perms"
  role = aws_iam_role.lambda-role.id

  policy = data.aws_iam_policy_document.lambda-exec-policy.json
}

#Attach AWSLambdaBasicExecutionRole for logging
resource "aws_iam_role_policy_attachment" "lambda-logging" {
  role       = aws_iam_role.lambda-role.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}
