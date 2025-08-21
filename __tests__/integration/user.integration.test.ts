import request from 'supertest';
import app from '../src/app';
describe('User Integration Tests', () => {
  it('should get user profile information', async () => {
    const response = await request(app).get('/api/users/profile').set('Authorization', 'Bearer validToken');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('email');
  });
});