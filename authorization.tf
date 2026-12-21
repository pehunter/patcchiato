resource "aws_cognito_user_pool" "patcchiato-pool" {
  name = "patcchiato-creator"

  admin_create_user_config {
    allow_admin_create_user_only = true
  }
}

resource "aws_cognito_user_pool_client" "patcchiato-app-client" {
  name                                 = "patcchiato"
  user_pool_id                         = aws_cognito_user_pool.patcchiato-pool.id
  callback_urls                        = ["https://${aws_cloudfront_distribution.sipper-dist.domain_name}"]
  allowed_oauth_flows_user_pool_client = true
  allowed_oauth_flows                  = ["code", "implicit"]
  allowed_oauth_scopes                 = ["email", "openid"]
  supported_identity_providers         = ["COGNITO"]
}

resource "aws_cognito_user_pool_domain" "login-screen" {
  domain                = "patcchiato-login"
  user_pool_id          = aws_cognito_user_pool.patcchiato-pool.id
  managed_login_version = 2
}

resource "aws_cognito_user_pool_ui_customization" "login-screen-default-ui" {
  client_id    = aws_cognito_user_pool_client.patcchiato-app-client.id
  user_pool_id = aws_cognito_user_pool_domain.login-screen.user_pool_id
  css          = ".label-customizable {font-weight: 400;}"
}

resource "random_password" "temp-pass" {
  length      = 16
  min_special = 1
  min_upper   = 1
  min_lower   = 1
  min_numeric = 1
}

resource "aws_cognito_user" "patcchiato" {
  user_pool_id = aws_cognito_user_pool.patcchiato-pool.id
  username     = "patch"

  attributes = {
    email = "patrickhunter1212@gmail.com"
  }
  temporary_password = random_password.temp-pass.result
}