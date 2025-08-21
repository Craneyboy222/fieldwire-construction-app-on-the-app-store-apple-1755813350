import AWS from 'aws-sdk';

const s3 = new AWS.S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer) => {
  try {
    const params = { Bucket: bucket, Key: key, Body: body };
    await s3.upload(params).promise();
  } catch (error) {
    console.error('Error uploading file to S3:', error);
  }
};

export const getFile = async (bucket: string, key: string) => {
  try {
    const params = { Bucket: bucket, Key: key };
    const data = await s3.getObject(params).promise();
    return data.Body;
  } catch (error) {
    console.error('Error getting file from S3:', error);
    return null;
  }
};
