import request from 'supertest';
import app from '../src/app';
describe('API Unit Tests', () => {
  it('should retrieve list of projects', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(response.body).toBeInstanceOf(Array);
  });
  it('should create a new project', async () => {
    const newProject = { name: 'New Project', description: 'Project Description' };
    const response = await request(app).post('/api/projects').send(newProject);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});