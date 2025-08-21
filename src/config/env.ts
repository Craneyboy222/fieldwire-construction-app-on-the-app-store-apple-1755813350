import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/enterprise_app';
export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'your_s3_bucket_name';
export const OAUTH2_CLIENT_ID = process.env.OAUTH2_CLIENT_ID || 'your_oauth2_client_id';
export const OAUTH2_CLIENT_SECRET = process.env.OAUTH2_CLIENT_SECRET || 'your_oauth2_client_secret';