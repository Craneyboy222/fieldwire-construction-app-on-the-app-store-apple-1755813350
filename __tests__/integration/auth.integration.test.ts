import request from 'supertest';
import app from '../src/app';
describe('Authentication Integration Tests', () => {
  it('should login successfully with valid credentials', async () => {
    const response = await request(app).post('/api/auth/login').send({ email: 'test@example.com', password: 'password123' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
  it('should fail login with invalid credentials', async () => {
    const response = await request(app).post('/api/auth/login').send({ email: 'test@example.com', password: 'wrongpassword' });
    expect(response.status).toBe(401);
  });
});