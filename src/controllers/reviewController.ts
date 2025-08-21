import { Request, Response } from 'express';
import { Issues } from '../models';
import { validationResult } from 'express-validator';

export const getIssues = async (req: Request, res: Response) => {
  try {
    const issues = await Issues.findAll();
    res.json(issues);
  } catch (error) {
    console.error('Error fetching issues:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const reportIssue = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { project_id, reported_by, description, status } = req.body;
    const newIssue = await Issues.create({ project_id, reported_by, description, status, created_at: new Date() });
    res.status(201).json(newIssue);
  } catch (error) {
    console.error('Error reporting issue:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getIssueById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const issue = await Issues.findByPk(id);
    if (!issue) {
      return res.status(404).json({ message: 'Issue not found' });
    }
    res.json(issue);
  } catch (error) {
    console.error('Error fetching issue:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};