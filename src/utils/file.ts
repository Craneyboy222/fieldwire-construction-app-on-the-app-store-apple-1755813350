import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const uploadFile = async (fileContent, bucketName, key) => {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: fileContent
  };

  return await s3.upload(params).promise();
};

export const deleteFile = async (bucketName, key) => {
  const params = {
    Bucket: bucketName,
    Key: key
  };

  return await s3.deleteObject(params).promise();
};