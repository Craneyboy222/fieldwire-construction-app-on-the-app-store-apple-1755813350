/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

export const config = {
  databaseUrl: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/mydb',
  awsS3Bucket: process.env.AWS_S3_BUCKET || 'my-bucket',
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
  oauthClientId: process.env.OAUTH_CLIENT_ID || 'your_oauth_client_id',
  oauthClientSecret: process.env.OAUTH_CLIENT_SECRET || 'your_oauth_client_secret',
  firebaseServerKey: process.env.FIREBASE_SERVER_KEY || 'your_firebase_server_key'
};
