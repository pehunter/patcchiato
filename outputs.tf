output "api_url" {
  description = "URL of the API gateway"
  value       = aws_apigatewayv2_api.gateway.api_endpoint
}

output "cloudfront_url" {
  description = "URL of the cloudfront distribution"
  value       = "https://${aws_cloudfront_distribution.sipper-dist.domain_name}"
}

output "cognito_oidc_url" {
  description = "URL for cognito identity provider"
  value       = "https://${aws_cognito_user_pool.patcchiato-pool.endpoint}"
}

output "frontend_client_token" {
  description = "Token for frontend to authenticate users"
  value       = aws_cognito_user_pool_client.patcchiato-app-client.id
}

output "patch_temp_password" {
  description = "Temporary password for creator account"
  sensitive   = true
  value       = random_password.temp-pass.result
}