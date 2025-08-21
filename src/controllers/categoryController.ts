import { Request, Response } from 'express';
import { Blueprints } from '../models';
import { validationResult } from 'express-validator';
import AWS from 'aws-sdk';

AWS.config.update({ region: 'us-west-2' });
const s3 = new AWS.S3();

export const getBlueprints = async (req: Request, res: Response) => {
  try {
    const blueprints = await Blueprints.findAll();
    res.json(blueprints);
  } catch (error) {
    console.error('Error fetching blueprints:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const uploadBlueprint = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { project_id, version } = req.body;
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    const params = {
      Bucket: process.env.S3_BUCKET_NAME!,
      Key: `blueprints/${file.originalname}`,
      Body: file.buffer
    };
    const uploadResult = await s3.upload(params).promise();
    const newBlueprint = await Blueprints.create({ project_id, file_path: uploadResult.Location, version });
    res.status(201).json(newBlueprint);
  } catch (error) {
    console.error('Error uploading blueprint:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getBlueprintById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const blueprint = await Blueprints.findByPk(id);
    if (!blueprint) {
      return res.status(404).json({ message: 'Blueprint not found' });
    }
    res.json(blueprint);
  } catch (error) {
    console.error('Error fetching blueprint:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};