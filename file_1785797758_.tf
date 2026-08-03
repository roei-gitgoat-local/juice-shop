provider "aws" {
  region = "us-east-1"
}

# Insecure S3 bucket with public read ACL.
resource "aws_s3_bucket" "insecure_bucket" {
  bucket = "insecure-bucket-test"
  acl    = "public-read"
}

# Security Group allowing SSH access from anywhere.
resource "aws_security_group" "insecure_sg" {
  name        = "insecure-sg"
  description = "Allow SSH from anywhere"
  vpc_id      = "vpc-12345678"

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# Overly permissive IAM policy.
resource "aws_iam_policy" "insecure_policy" {
  name        = "insecure_policy"
  description = "Insecure policy that allows all actions on all resources"
  policy      = <<EOF
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Action": "*",
            "Effect": "Allow",
            "Resource": "*"
        }
    ]
}
\EOF
}
