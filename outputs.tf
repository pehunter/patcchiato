output "api_url" {
  description = "URL of the API gateway"
  value       = aws_apigatewayv2_api.gateway.api_endpoint
}

output "cloudfront_url" {
  description = "URL of the cloudfront distribution"
  value       = aws_cloudfront_distribution.sipper-dist.domain_name
}