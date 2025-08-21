import request from 'supertest';
import app from '../src/app';

describe('API Integration Tests', () => {
  test('GET /api/projects should return projects', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });

  test('POST /api/projects should create a project', async () => {
    const newProject = { name: 'New Project', description: 'New project description', start_date: new Date(), end_date: new Date(), status: 'planned' };
    const response = await request(app)
      .post('/api/projects')
      .send(newProject);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/tasks should return tasks', async () => {
    const response = await request(app).get('/api/tasks');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
});