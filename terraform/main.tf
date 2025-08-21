provider "aws" {
  profile = "default"
  region  = "us-west-2"
}

resource "aws_s3_bucket" "blueprints" {
  bucket = "enterprise-app-blueprints"
  acl    = "private"
}

resource "aws_s3_bucket" "media" {
  bucket = "enterprise-app-media"
  acl    = "private"
}

resource "aws_eks_cluster" "enterprise" {
  name     = "enterprise-cluster"
  role_arn = aws_iam_role.eks.arn

  vpc_config {
    subnet_ids = [aws_subnet.first.id, aws_subnet.second.id]
  }
}

resource "aws_iam_role" "eks" {
  name = "eks-role"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "eks.amazonaws.com"
        }
      }
    ]
  })
}
