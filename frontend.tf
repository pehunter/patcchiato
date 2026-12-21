#Bucket

resource "aws_s3_bucket" "static" {
  bucket        = "sip-bucket-19230123"
  force_destroy = true
}

resource "aws_s3_bucket_cors_configuration" "presigned-cors" {
  bucket = aws_s3_bucket.static.id

  cors_rule {
    allowed_methods = ["PUT"]
    allowed_headers = ["*"]
    allowed_origins = ["*"]
  }
}

locals {
  mime_types = {
    "html" = "text/html"
    "js"   = "text/javascript"
    "css"  = "text/css"
    "svg"  = "image/svg+xml"
  }
}

resource "aws_s3_object" "files" {
  for_each = fileset("artifacts/static/", "**/*")

  bucket = aws_s3_bucket.static.bucket
  key    = each.value
  source = "artifacts/static/${each.value}"
  etag   = filemd5("artifacts/static/${each.value}")

  content_type = lookup(local.mime_types, element(split(".", each.value), length(split(".", each.value)) - 1), "text/html")
  depends_on   = [aws_s3_bucket.static]
}

#Bucket policy
data "aws_iam_policy_document" "cloudfront-read" {
  statement {
    sid    = "AllowCloudFrontRead"
    effect = "Allow"

    principals {
      type        = "Service"
      identifiers = ["cloudfront.amazonaws.com"]
    }

    actions = ["s3:GetObject"]

    resources = ["${aws_s3_bucket.static.arn}/*", "${aws_s3_bucket.static.arn}/images/*"]

    condition {
      test     = "StringEquals"
      variable = "AWS:SourceArn"
      values   = [aws_cloudfront_distribution.sipper-dist.arn]
    }
  }
}

resource "aws_s3_bucket_policy" "allow-cloudfront" {
  bucket = aws_s3_bucket.static.bucket
  policy = data.aws_iam_policy_document.cloudfront-read.json
}

#Cloudfront
variable "s3_origin_id" {
  type    = string
  default = "s3-origin-id"
}

resource "aws_cloudfront_origin_access_control" "what-is-an-oac" {
  name                              = "sip-oac"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_distribution" "sipper-dist" {
  origin {
    domain_name              = aws_s3_bucket.static.bucket_regional_domain_name
    origin_access_control_id = aws_cloudfront_origin_access_control.what-is-an-oac.id
    origin_id                = var.s3_origin_id
  }
  enabled             = true
  is_ipv6_enabled     = true
  default_root_object = "index.html"

  restrictions {
    geo_restriction {
      restriction_type = "whitelist"
      locations        = ["US", "CA", "GB", "DE"]
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = true
  }

  default_cache_behavior {
    cached_methods         = ["GET", "HEAD"]
    allowed_methods        = ["GET", "HEAD"]
    viewer_protocol_policy = "redirect-to-https"
    target_origin_id       = var.s3_origin_id
    forwarded_values {
      query_string = false

      cookies {
        forward = "none"
      }
    }
  }
}
